import Docxtemplater from "docxtemplater";
import PizZip from "pizzip";
import { PDFDocument, StandardFonts, degrees, rgb, type PDFImage } from "pdf-lib";
import type { PositionedField, TemplateFormat } from "@/lib/types";
import type { TemplateInspection } from "@/lib/types";
import { ensurePdfCompatibleImage } from "@/lib/assets";

const SUPPORTED_NAME = /^[\p{L}_][\p{L}\p{N}_. -]*$/u;
const TOKEN_PATTERN = /\{\{\s*([^{}]+?)\s*\}\}/g;
/** Image pixels are interpreted as CSS pixels at 96 px/in when creating printable PDFs. */
export const IMAGE_TEMPLATE_DPI = 96;

/** Line spacing for multi-line text, as a multiple of the font size. Matches the designer preview. */
export const LINE_HEIGHT = 1.2;
/** Canvas pixels per PDF point for non-Latin text images (288 dpi). */
const TEXT_IMAGE_SCALE = 4;

/** Splits text on line breaks, then wraps words greedily to maxWidth when one is set. */
export function wrapLines(text: string, measure: (text: string) => number, maxWidth?: number): string[] {
  const lines: string[] = [];
  for (const paragraph of text.replace(/\r\n?/g, "\n").split("\n")) {
    if (!maxWidth) { lines.push(paragraph); continue; }
    let line = "";
    for (const word of paragraph.split(/\s+/).filter(Boolean)) {
      const candidate = line ? `${line} ${word}` : word;
      if (line && measure(candidate) > maxWidth) { lines.push(line); line = word; } else line = candidate;
    }
    lines.push(line);
  }
  return lines;
}

export function cssFontFamily(family: PositionedField["fontFamily"]): string {
  if (family === "TimesRoman") return '"Times New Roman", Times, "Noto Sans Devanagari", serif';
  if (family === "Courier") return '"Courier New", Courier, "Noto Sans Devanagari", monospace';
  return 'Helvetica, Arial, "Noto Sans Devanagari", sans-serif';
}

/** Renders text with the browser's own shaping (Devanagari and other scripts) and returns a PNG sized in PDF points. */
async function renderTextBlock(text: string, field: PositionedField, fontSize: number, maxWidth?: number) {
  const scale = TEXT_IMAGE_SCALE;
  const font = `${field.italic ? "italic " : ""}${field.bold ? 700 : 400} ${fontSize * scale}px ${cssFontFamily(field.fontFamily)}`;
  await document.fonts.load(font, text);
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  if (!context) throw new Error("This browser cannot draw text for non-Latin scripts.");
  context.font = font;
  const lines = wrapLines(text, (value) => context.measureText(value).width / scale, maxWidth);
  const metrics = context.measureText(lines.join(" ") || "M");
  const ascent = metrics.fontBoundingBoxAscent;
  const descent = metrics.fontBoundingBoxDescent;
  const lineHeight = fontSize * LINE_HEIGHT * scale;
  const widths = lines.map((line) => context.measureText(line).width);
  canvas.width = Math.max(1, Math.ceil(Math.max(...widths)));
  canvas.height = Math.max(1, Math.ceil(ascent + descent + (lines.length - 1) * lineHeight));
  context.font = font; // resizing the canvas resets its state
  context.fillStyle = field.color;
  context.strokeStyle = field.color;
  context.lineWidth = Math.max(0.5, fontSize * 0.04) * scale;
  lines.forEach((line, index) => {
    const x = field.align === "center" ? (canvas.width - widths[index]) / 2 : field.align === "right" ? canvas.width - widths[index] : 0;
    const baseline = ascent + index * lineHeight;
    context.fillText(line, x, baseline);
    if (field.underline && line) {
      const underlineY = baseline + Math.max(0.8, fontSize * 0.06) * scale;
      context.beginPath();
      context.moveTo(x, underlineY);
      context.lineTo(x + widths[index], underlineY);
      context.stroke();
    }
  });
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
  if (!blob) throw new Error("Could not render this text.");
  return { png: new Uint8Array(await blob.arrayBuffer()), width: canvas.width / scale, height: canvas.height / scale };
}

export function imagePixelDimensionsToPdfPoints(width: number, height: number) {
  const pointsPerPixel = 72 / IMAGE_TEMPLATE_DPI;
  return { width: width * pointsPerPixel, height: height * pointsPerPixel };
}

export function getFieldPdfPosition(field: PositionedField, pageWidth: number, pageHeight: number, textWidth: number, ascent: number) {
  const anchor = field.x * pageWidth;
  const x = field.align === "center" ? anchor - textWidth / 2 : field.align === "right" ? anchor - textWidth : anchor;
  const baselineFromTop = field.y * pageHeight + ascent;
  return { x, baselineFromTop };
}

function wordXmlFiles(zip: PizZip) {
  return zip.file(/^word\/(document|header\d*|footer\d*|footnotes|endnotes)\.xml$/);
}

function flattenXml(xml: string): string {
  return xml.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'");
}

export function inspectTemplate(blob: Blob): Promise<TemplateInspection> {
  return blob.arrayBuffer().then((buffer) => {
    let zip: PizZip;
    try {
      zip = new PizZip(buffer);
    } catch {
      throw new Error("This file is not a readable DOCX package. Choose a .docx Word document.");
    }
    const text = wordXmlFiles(zip).map((file) => flattenXml(file.asText())).join("\n");
    const placeholders = new Set<string>();
    const unsupportedTokens = new Set<string>();
    for (const match of text.matchAll(TOKEN_PATTERN)) {
      const name = match[1].trim();
      if (SUPPORTED_NAME.test(name)) placeholders.add(name);
      else unsupportedTokens.add(`{{${name}}}`);
    }
    return { placeholders: [...placeholders], unsupportedTokens: [...unsupportedTokens] };
  });
}

export function renderDocxTemplate(template: Blob, values: Record<string, string>): Promise<Blob> {
  return template.arrayBuffer().then(async (buffer) => {
    try {
      const zip = new PizZip(buffer);
      const found = new Set<string>();
      for (const file of wordXmlFiles(zip)) {
        for (const match of flattenXml(file.asText()).matchAll(TOKEN_PATTERN)) found.add(match[1].trim());
      }
      const missing = [...found].filter((name) => !String(values[name] ?? "").trim());
      if (missing.length) throw new Error(`Missing required template values: ${missing.map((name) => `{{${name}}}`).join(", ")}.`);
      const doc = new Docxtemplater(zip, {
        paragraphLoop: true,
        linebreaks: true,
        delimiters: { start: "{{", end: "}}" },
      });
      doc.render(values);
      const generated = doc.getZip().generate({
        type: "blob",
        mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        compression: "DEFLATE",
        compressionOptions: { level: 6 },
      });
      const check = new PizZip(await generated.arrayBuffer());
      const leftovers = wordXmlFiles(check).flatMap((file) => [...flattenXml(file.asText()).matchAll(TOKEN_PATTERN)].map((match) => match[0]));
      if (leftovers.length) throw new Error(`Unreplaced placeholder${leftovers.length > 1 ? "s" : ""}: ${[...new Set(leftovers)].join(", ")}. Keep each placeholder together in one Word text run, like {{student_name}}.`);
      return generated;
    } catch (error) {
      const message = error instanceof Error ? error.message : "DOCX merge failed.";
      if (message.includes("Unreplaced placeholder") || message.includes("Missing required template values")) throw error;
      if (message.includes("Multi error")) throw new Error(`The template could not be merged: ${message}`);
      throw new Error(`The template could not be merged. Check that every tag is written as {{field_name}} and is in a supported Word text area. ${message}`);
    }
  });
}

export async function renderPositionedTemplate(
  template: Blob,
  format: TemplateFormat,
  fields: PositionedField[],
  values: Record<string, string>,
  assets?: Record<string, Blob>
): Promise<Blob> {
  const pdf = format === "pdf" ? await PDFDocument.load(await template.arrayBuffer()) : await PDFDocument.create();
  if (format === "image") {
    const bytes = new Uint8Array(await template.arrayBuffer());
    const image = template.type === "image/png" ? await pdf.embedPng(bytes) : await pdf.embedJpg(bytes);
    const dimensions = imagePixelDimensionsToPdfPoints(image.width, image.height);
    pdf.addPage([dimensions.width, dimensions.height]).drawImage(image, { x: 0, y: 0, width: dimensions.width, height: dimensions.height });
  }
  const pageCount = pdf.getPageCount();
  if (!pageCount) throw new Error("The selected template has no printable pages.");

  for (let pageIndex = 0; pageIndex < pageCount; pageIndex++) {
    const page = pdf.getPage(pageIndex);
    const crop = page.getCropBox();
    const rotation = ((page.getRotation().angle % 360) + 360) % 360;
    const displayWidth = rotation === 90 || rotation === 270 ? crop.height : crop.width;
    const displayHeight = rotation === 90 || rotation === 270 ? crop.width : crop.height;

    const toPdfPoint = (x: number, yFromTop: number) => {
      if (rotation === 90) return { x: crop.x + yFromTop, y: crop.y + x };
      if (rotation === 180) return { x: crop.x + crop.width - x, y: crop.y + yFromTop };
      if (rotation === 270) return { x: crop.x + crop.width - yFromTop, y: crop.y + crop.height - x };
      return { x: crop.x + x, y: crop.y + crop.height - yFromTop };
    };

    // Draws an image whose top-left corner is (left, top) in upright display coordinates.
    const placeImage = (image: PDFImage, left: number, top: number, width: number, height: number) => {
      const origin = rotation === 180 ? toPdfPoint(left + width, top + height)
        : rotation === 270 ? toPdfPoint(left + width, top)
          : toPdfPoint(left, top + height);
      page.drawImage(image, { x: origin.x, y: origin.y, width, height, rotate: degrees(rotation) });
    };

    // Filter fields according to pageScope ("all", "selected", or "current")
    const pageFields = fields.filter((field) => {
      const scope = field.pageScope ?? "current";
      if (scope === "all") return true;
      if (scope === "selected") return (field.targetPages ?? [field.page]).includes(pageIndex);
      return field.page === pageIndex;
    });

    for (const field of pageFields) {
      if (field.type === "image") {
        const imageBlob = assets?.[field.id];
        if (!imageBlob) {
          if (field.required === true) {
            throw new Error(`Missing required image for field “${field.name || field.column || "Image"}”.`);
          }
          continue;
        }

        const { bytes, format: imgFormat } = await ensurePdfCompatibleImage(imageBlob);
        const embeddedImage = imgFormat === "png" ? await pdf.embedPng(bytes) : await pdf.embedJpg(bytes);

        const boxWidth = Math.max(4, (field.width ?? 0.2) * displayWidth);
        const boxHeight = Math.max(4, (field.height ?? 0.1) * displayHeight);
        const anchorX = field.x * displayWidth;
        const anchorY = field.y * displayHeight;

        const imgAspect = embeddedImage.width / embeddedImage.height;
        const boxAspect = boxWidth / boxHeight;

        let drawWidth = boxWidth;
        let drawHeight = boxHeight;

        if (field.preserveAspectRatio !== false) {
          if (field.fit === "cover") {
            if (imgAspect > boxAspect) {
              drawHeight = boxHeight;
              drawWidth = boxHeight * imgAspect;
            } else {
              drawWidth = boxWidth;
              drawHeight = boxWidth / imgAspect;
            }
          } else {
            // Default "contain"
            if (imgAspect > boxAspect) {
              drawWidth = boxWidth;
              drawHeight = boxWidth / imgAspect;
            } else {
              drawHeight = boxHeight;
              drawWidth = boxHeight * imgAspect;
            }
          }
        }

        const displayX = anchorX + (boxWidth - drawWidth) / 2;
        const displayY = anchorY + (boxHeight - drawHeight) / 2;

        if (displayX < 0 || displayX + drawWidth > displayWidth || displayY < 0 || displayY + drawHeight > displayHeight) {
          throw new Error(`The image for “${field.name || field.column || "Image"}” extends beyond the page. Move the field inward or reduce its dimensions.`);
        }

        placeImage(embeddedImage, displayX, displayY, drawWidth, drawHeight);
        continue;
      }

      // Text field rendering
      const value = String(values[field.id] ?? "");
      if (!value.trim()) continue;
      const fontSize = Math.max(4, field.size * displayWidth);
      const lineHeight = fontSize * LINE_HEIGHT;
      const maxWidth = field.maxWidth ? field.maxWidth * displayWidth : undefined;
      const overflow = () => new Error(`The value for “${field.column}” extends beyond the page. Move the field inward, reduce its font size, or set a wrap width.`);
      const family = field.fontFamily ?? "Helvetica";
      const fontName = family === "TimesRoman"
        ? (field.bold ? (field.italic ? StandardFonts.TimesRomanBoldItalic : StandardFonts.TimesRomanBold) : (field.italic ? StandardFonts.TimesRomanItalic : StandardFonts.TimesRoman))
        : family === "Courier"
          ? (field.bold ? (field.italic ? StandardFonts.CourierBoldOblique : StandardFonts.CourierBold) : (field.italic ? StandardFonts.CourierOblique : StandardFonts.Courier))
          : (field.bold ? (field.italic ? StandardFonts.HelveticaBoldOblique : StandardFonts.HelveticaBold) : (field.italic ? StandardFonts.HelveticaOblique : StandardFonts.Helvetica));
      const font = await pdf.embedFont(fontName);
      let latin = true;
      try { font.encodeText(value.replace(/[\r\n]/g, "")); } catch { latin = false; }

      if (!latin) {
        // Standard PDF fonts are Latin-only; other scripts are shaped by the browser and placed as a high-resolution image.
        if (typeof document === "undefined") throw new Error(`The value for “${field.column}” uses characters outside the built-in PDF fonts. Hindi and other scripts are rendered in the browser only.`);
        const block = await renderTextBlock(value, field, fontSize, maxWidth);
        const left = field.align === "center" ? field.x * displayWidth - block.width / 2 : field.align === "right" ? field.x * displayWidth - block.width : field.x * displayWidth;
        const top = field.y * displayHeight;
        if (left < 0 || left + block.width > displayWidth || top < 0 || top + block.height > displayHeight) throw overflow();
        placeImage(await pdf.embedPng(block.png), left, top, block.width, block.height);
        continue;
      }

      const ascent = font.heightAtSize(fontSize, { descender: false });
      const lines = wrapLines(value, (text) => font.widthOfTextAtSize(text, fontSize), maxWidth);
      const [r, g, b] = [1, 3, 5].map((offset) => parseInt(field.color.slice(offset, offset + 2), 16) / 255);
      if (field.y < 0 || field.y * displayHeight + (lines.length - 1) * lineHeight + fontSize > displayHeight) throw overflow();
      lines.forEach((line, index) => {
        const width = font.widthOfTextAtSize(line, fontSize);
        const position = getFieldPdfPosition(field, displayWidth, displayHeight, width, ascent);
        const displayX = position.x;
        const baselineFromTop = position.baselineFromTop + index * lineHeight;
        if (displayX < 0 || displayX + width > displayWidth) throw overflow();
        const origin = toPdfPoint(displayX, baselineFromTop);
        page.drawText(line, { x: origin.x, y: origin.y, size: fontSize, font, color: rgb(r, g, b), rotate: degrees(rotation) });
        if (field.underline && line) {
          const lineY = baselineFromTop + Math.max(0.8, fontSize * 0.06);
          page.drawLine({ start: toPdfPoint(displayX, lineY), end: toPdfPoint(displayX + width, lineY), thickness: Math.max(0.5, fontSize * 0.04), color: rgb(r, g, b) });
        }
      });
    }
  }
  return new Blob([new Uint8Array(await pdf.save())], { type: "application/pdf" });
}

