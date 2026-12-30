import { extractText, getDocumentProxy } from "unpdf"

// Text of a PDF. Scanned pages have no text layer and come back empty.
export async function pdfText(file: File) {
  const pdf = await getDocumentProxy(new Uint8Array(await file.arrayBuffer()))
  const { text } = await extractText(pdf, { mergePages: true })
  return text.trim()
}
