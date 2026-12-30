export interface SplitPdfPreset {
  slug: string;
  name: string;
  title: string;
  description: string;
  defaultRange: string;
  rules: string[];
}

export const SPLIT_PDF_PRESETS: SplitPdfPreset[] = [
  {
    slug: "extract-pages-from-pdf",
    name: "Extract Specific Pages from PDF",
    title: "Extract Pages from PDF Online Free (Keep Only Selected Pages)",
    description: "Select and extract exact pages (such as page 1 or pages 1-3) from any multi-page PDF file locally on your phone with zero server uploads.",
    defaultRange: "1",
    rules: [
      "Enter page numbers or ranges separated by commas (Example: 1, 3, 5-7).",
      "100% browser-based processing — your confidential PDF never leaves your device.",
      "Outputs a clean, lightweight PDF containing only your selected pages."
    ]
  },
  {
    slug: "remove-pages-from-pdf",
    name: "Delete / Remove Pages from PDF",
    title: "Remove Unwanted Pages from PDF Online Free (Mobile & PC)",
    description: "Delete extra, blank, or unnecessary pages from a PDF document and save a clean PDF instantly.",
    defaultRange: "1",
    rules: [
      "Keep only the pages you need for government exam or portal upload.",
      "Reduces total PDF file size automatically by removing unused pages."
    ]
  },
  {
    slug: "extract-first-page-bank-passbook-pdf",
    name: "Extract First Page of Bank Passbook / Statement",
    title: "Extract Page 1 of Bank Statement PDF for EPFO & KYC Upload",
    description: "Extract only the first page showing your Name, Account Number, and IFSC code from a multi-page bank statement PDF.",
    defaultRange: "1",
    rules: [
      "EPFO and scholarship portals only need the first page showing account details and IFSC.",
      "Keeping only Page 1 dramatically reduces PDF file size under 200KB–300KB."
    ]
  },
  {
    slug: "split-marksheet-pdf-pages",
    name: "Split Marksheet & Degree PDF Pages",
    title: "Split Semester Marksheet PDF into Individual Certificate PDFs",
    description: "Separate combined 10th, 12th, and semester marksheet PDFs into single-certificate files for SSC, UPSC, and KPSC portals.",
    defaultRange: "1",
    rules: [
      "Recruitment portals ask you to upload 10th, 12th, and Degree certificates in separate slots.",
      "Extract each certificate cleanly without losing original scan resolution."
    ]
  },
  {
    slug: "pdf-page-cutter-online",
    name: "PDF Page Cutter & Trimmer",
    title: "Cut & Trim PDF Pages Online Free (Fast Browser PDF Splitter)",
    description: "Trim large multi-page PDF files down to exact required pages in seconds without installing any app.",
    defaultRange: "1-2",
    rules: [
      "Supports single pages (1, 4) and page ranges (1-3).",
      "Zero watermarks and instant download."
    ]
  },
  {
    slug: "split-pdf-for-ssc-upsc-upload",
    name: "Split PDF for SSC, UPSC & KPSC Upload",
    title: "Split & Extract PDF Pages for Govt Exam Document Verification",
    description: "Separate combined document PDFs into individual certificate files ready for SSC, UPSC DAF, and KPSC portals.",
    defaultRange: "1",
    rules: [
      "Preserves original text and barcode sharpness.",
      "100% private on your mobile browser."
    ]
  },
  {
    slug: "remove-last-page-from-pdf",
    name: "Remove Blank or Last Page from PDF",
    title: "Delete Blank or Extra Pages from PDF Online Free",
    description: "Clean up scanned PDFs by removing accidental blank pages or terms-and-conditions pages before uploading.",
    defaultRange: "1",
    rules: [
      "Select only the valid document pages to keep.",
      "Instant offline browser execution."
    ]
  },
  {
    slug: "extract-e-aadhaar-front-page-pdf",
    name: "Extract E-Aadhaar Card Page from PDF",
    title: "Trim E-Aadhaar PDF to Single Page Online Free",
    description: "Extract or save a clean single-page Aadhaar PDF ready for portal KYC submissions.",
    defaultRange: "1",
    rules: [
      "Unlock your E-Aadhaar first if it is password-protected.",
      "100% local processing on your phone."
    ]
  },
  {
    slug: "extract-10th-12th-certificate-from-pdf",
    name: "Extract 10th / SSLC Certificate from Combined PDF",
    title: "Extract 10th / SSLC Marks Card Page from Combined Document PDF",
    description: "Separate your 10th / SSLC age-proof certificate from a multi-page marksheet PDF for SSC, UPSC, and KPSC forms.",
    defaultRange: "1",
    rules: [
      "Tap only the page number containing your 10th / SSLC marks card.",
      "Preserves original barcode and seal sharpness."
    ]
  },
  {
    slug: "extract-caste-income-page-from-pdf",
    name: "Extract Caste / Income Certificate Page from PDF",
    title: "Split & Extract Category Certificate Page from Multi-Page PDF",
    description: "Keep only the valid Caste, EWS, or Income certificate page before uploading to scholarship or exam portals.",
    defaultRange: "1",
    rules: [
      "Removes extra instruction pages automatically.",
      "100% browser-based privacy."
    ]
  },
  {
    slug: "remove-first-or-middle-page-pdf",
    name: "Remove Specific Pages from PDF Online",
    title: "Delete Any Page (First, Middle, or Last) from PDF Online Free",
    description: "Unselect unwanted pages in a multi-page PDF and download a clean PDF containing only the pages you need.",
    defaultRange: "1-2",
    rules: [
      "Use the interactive Page chips to toggle pages on or off.",
      "Zero server uploads and no watermarks."
    ]
  }
];