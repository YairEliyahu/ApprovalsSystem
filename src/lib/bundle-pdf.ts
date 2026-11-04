import { readFile } from "fs/promises";
import path from "path";
import fontkit from "@pdf-lib/fontkit";
import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage } from "pdf-lib";

export type BundleSource = {
  title: string;
  expiresAt: Date | null;
  mimeType: string;
  bytes: Buffer;
};

const pageWidth = 595.28;
const pageHeight = 841.89;
const margin = 40;
const headerHeight = 74;

let fontBytes: Uint8Array | undefined;

async function hebrewFont() {
  if (!fontBytes) {
    fontBytes = await readFile(path.join(process.cwd(), "assets/fonts/NotoSansHebrew-Regular.ttf"));
  }
  return fontBytes;
}

function runs(text: string) {
  const parts: { rtl: boolean; text: string }[] = [];
  for (const char of text) {
    const hebrew = /[\u0590-\u08FF]/.test(char);
    const latin = /[A-Za-z0-9]/.test(char);
    if (!hebrew && !latin) {
      if (parts.length === 0) parts.push({ rtl: false, text: char });
      else parts[parts.length - 1].text += char;
      continue;
    }
    const last = parts[parts.length - 1];
    if (!last || last.rtl !== hebrew) parts.push({ rtl: hebrew, text: char });
    else last.text += char;
  }
  return parts;
}

function drawable(font: PDFFont, text: string) {
  let out = "";
  for (const char of text) {
    try {
      font.widthOfTextAtSize(char, 10);
      out += char;
    } catch {
      out += " ";
    }
  }
  return out;
}

function clip(text: string, max: number) {
  const chars = [...text];
  if (chars.length <= max) return text;
  return `${chars.slice(0, max - 1).join("")}…`;
}

function expiryLabel(date: Date | null) {
  if (!date) return "ללא תוקף";
  const day = String(date.getUTCDate()).padStart(2, "0");
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  return `${day}.${month}.${date.getUTCFullYear()}`;
}

function producedLabel(date: Date) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Jerusalem",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const part = (type: string) => parts.find((item) => item.type === type)?.value ?? "";
  return `${part("day")}.${part("month")}.${part("year")} ${part("hour")}:${part("minute")}`;
}

function drawLine(page: PDFPage, hebrew: PDFFont, latin: PDFFont, line: string, y: number, size: number, color: ReturnType<typeof rgb>) {
  let cursor = pageWidth - margin;
  for (const part of runs(line)) {
    const font = part.rtl ? hebrew : latin;
    const shown = drawable(font, part.text);
    const width = font.widthOfTextAtSize(shown, size);
    cursor -= width;
    if (cursor < margin) break;
    page.drawText(shown, { x: cursor, y, size, font, color });
  }
}

function drawHeader(page: PDFPage, hebrew: PDFFont, latin: PDFFont, lines: string[]) {
  page.drawRectangle({
    x: 0,
    y: pageHeight - headerHeight,
    width: pageWidth,
    height: headerHeight,
    color: rgb(0.93, 0.95, 0.99),
  });
  lines.forEach((line, index) => {
    drawLine(
      page,
      hebrew,
      latin,
      line,
      pageHeight - 22 - index * 16,
      index === 0 ? 12 : 9,
      index === 0 ? rgb(0.12, 0.16, 0.28) : rgb(0.35, 0.4, 0.55),
    );
  });
}

function fitted(width: number, height: number) {
  const boxWidth = pageWidth - margin * 2;
  const boxHeight = pageHeight - headerHeight - margin - 16;
  const scale = Math.min(boxWidth / width, boxHeight / height);
  const drawnWidth = width * scale;
  const drawnHeight = height * scale;
  return {
    x: margin + (boxWidth - drawnWidth) / 2,
    y: margin + (boxHeight - drawnHeight) / 2,
    width: drawnWidth,
    height: drawnHeight,
  };
}

export async function buildBundle(input: { name: string; generatedAt: Date; documents: BundleSource[] }) {
  const pdf = await PDFDocument.create();
  pdf.registerFontkit(fontkit);
  const font = await pdf.embedFont(await hebrewFont(), { subset: true });
  const latin = await pdf.embedFont(StandardFonts.Helvetica);
  const produced = producedLabel(input.generatedAt);

  for (const document of input.documents) {
    const title = clip(document.title, 80);
    const base = [clip(input.name, 80), `${title} - ${expiryLabel(document.expiresAt)}`, `הופק ${produced}`];
    if (document.mimeType === "application/pdf") {
      const source = await PDFDocument.load(document.bytes, { ignoreEncryption: true });
      const marker = await source.embedFont(StandardFonts.Helvetica);
      for (const sourcePage of source.getPages()) {
        sourcePage.drawText(".", { x: 1, y: 1, size: 1, font: marker, color: rgb(1, 1, 1) });
      }
      const embedded = await pdf.embedPdf(source, source.getPageIndices());
      embedded.forEach((item, index) => {
        const page = pdf.addPage([pageWidth, pageHeight]);
        const box = fitted(item.width, item.height);
        page.drawPage(item, box);
        const lines = embedded.length > 1 ? [...base, `עמוד ${index + 1} מתוך ${embedded.length}`] : base;
        drawHeader(page, font, latin, lines);
      });
      continue;
    }
    const image = document.mimeType === "image/png" ? await pdf.embedPng(document.bytes) : await pdf.embedJpg(document.bytes);
    const page = pdf.addPage([pageWidth, pageHeight]);
    page.drawImage(image, fitted(image.width, image.height));
    drawHeader(page, font, latin, base);
  }

  if (pdf.getPageCount() === 0) throw new Error("empty bundle");
  pdf.setTitle(clip(input.name, 80));
  pdf.setProducer("Approvals");
  return Buffer.from(await pdf.save());
}
