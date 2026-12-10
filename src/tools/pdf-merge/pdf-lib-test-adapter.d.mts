export interface PdfTestPage {
  drawText(text: string, options: { x: number; y: number; size?: number }): void;
  getSize(): { width: number; height: number };
}

export interface PdfTestDocument {
  addPage(size?: [number, number]): PdfTestPage;
  getPageCount(): number;
  getPage(index: number): PdfTestPage;
  getPages(): PdfTestPage[];
  save(options?: { useObjectStreams?: boolean }): Promise<Uint8Array>;
}

export declare const PDFDocument: {
  create(): Promise<PdfTestDocument>;
  load(bytes: ArrayBuffer | Uint8Array, options?: { ignoreEncryption?: boolean }): Promise<PdfTestDocument>;
}
