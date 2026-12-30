export interface JpgToPdfPreset {
  slug: string;
  examName: string;
  title: string;
  description: string;
  targetKb: number;
  docExamples: string;
  rules: string[];
}

export const JPG_TO_PDF_PRESETS: JpgToPdfPreset[] = [
  {
    slug: "jpg-to-pdf-under-200kb",
    examName: "JPG to PDF Under 200KB",
    title: "Convert JPG to PDF Under 200KB Online Free (Multi-Page Mobile Merger)",
    description: "Combine multiple mobile photos of marksheets or certificates into a single PDF under 200KB without uploading files to any server.",
    targetKb: 185,
    docExamples: "10th & 12th Marksheets, Caste & Income Certificate, Front/Back ID",
    rules: [
      "Combines multiple JPG/PNG photos into one clean PDF file.",
      "Automatically compresses output strictly under 200KB.",
      "100% private — all photos stay on your phone."
    ]
  },
  {
    slug: "jpg-to-pdf-under-300kb",
    examName: "JPG to PDF Under 300KB",
    title: "Convert Multiple JPG to PDF Under 300KB Online Free",
    description: "Merge 2 to 6 document photos into one PDF under 300KB for UPSC DAF, Passport Seva, and EPFO portals.",
    targetKb: 280,
    docExamples: "Semester Marksheets, Degree Certificate, Address Proof",
    rules: [
      "Output PDF compressed below 300KB.",
      "Supports reordering pages before merging."
    ]
  },
  {
    slug: "jpg-to-pdf-under-100kb",
    examName: "JPG to PDF Under 100KB",
    title: "Convert JPG to PDF Under 100KB Online Free (Strict Limit Tool)",
    description: "Turn 1 or 2 mobile photos into an ultra-light PDF strictly under 100KB for SSC and State PSC forms.",
    targetKb: 92,
    docExamples: "Single Marksheet, Domicile Certificate, Self-Declaration",
    rules: [
      "Output PDF guaranteed under 100KB.",
      "Best for 1–2 page documents."
    ]
  },
  {
    slug: "aadhaar-front-back-to-single-pdf",
    examName: "Aadhaar Front & Back to One PDF",
    title: "Merge Aadhaar Front and Back Photo into One PDF Under 200KB",
    description: "Combine front and back mobile photos of Aadhaar Card or Voter ID onto a single clean PDF page under 200KB.",
    targetKb: 180,
    docExamples: "Aadhaar Card Front & Back, Voter ID, Driving License",
    rules: [
      "Upload front photo first and back photo second.",
      "Keeps QR code, address, and Aadhaar number clearly readable."
    ]
  },
  {
    slug: "marksheets-to-single-pdf-merger",
    examName: "Marksheets to Single PDF Merger",
    title: "Merge 10th, 12th & Degree Marksheet Photos into One PDF",
    description: "Combine all semester or board marksheet photos into a single ordered PDF for document verification portals.",
    targetKb: 280,
    docExamples: "SSLC / 10th, PUC / 12th, All Semester Mark Cards",
    rules: [
      "Arrange marksheets in chronological order (10th → 12th → Degree).",
      "Compressed under 300KB for instant portal upload."
    ]
  },
  {
    slug: "ssc-jpg-to-pdf-converter",
    examName: "SSC JPG to PDF Converter",
    title: "SSC Document JPG to PDF Converter Under 200KB Online",
    description: "Convert mobile photos of educational and caste certificates into a single PDF for SSC document upload.",
    targetKb: 185,
    docExamples: "Matriculation Certificate, OBC/EWS/SC/ST Certificate",
    rules: [
      "Standard PDF (.pdf) output under 200KB.",
      "Zero server uploads."
    ]
  },
  {
    slug: "upsc-jpg-to-pdf-converter",
    examName: "UPSC JPG to PDF Converter",
    title: "UPSC OTR & DAF JPG to PDF Merger Under 300KB",
    description: "Merge multi-page certificates clicked on mobile into a single PDF under 300KB for UPSC forms.",
    targetKb: 275,
    docExamples: "Age Proof, Degree Certificate, Category Certificate",
    rules: [
      "Strictly under 300KB limit.",
      "Ensure all official stamps remain sharp."
    ]
  },
  {
    slug: "kpsc-jpg-to-pdf-converter",
    examName: "KPSC JPG to PDF Converter",
    title: "KPSC Document JPG to PDF Converter Under 200KB (Karnataka PSC)",
    description: "Combine SSLC marks card, Rural, Kannada Medium, and Caste certificates into PDFs under 200KB for KPSC.",
    targetKb: 180,
    docExamples: "SSLC Marks Card, Nadakacheri Caste/Income Certificate",
    rules: [
      "Output under 200KB for KPSC recruitment portal.",
      "100% browser-based privacy."
    ]
  },
  {
    slug: "neet-jee-jpg-to-pdf-converter",
    examName: "NEET & JEE JPG to PDF Converter",
    title: "NTA NEET & JEE Category Certificate JPG to PDF (50KB–300KB)",
    description: "Convert multi-page category or PwBD certificate photos into a single PDF between 50KB and 300KB.",
    targetKb: 220,
    docExamples: "SC/ST/OBC-NCL/EWS Certificate, PwBD Certificate",
    rules: [
      "NTA portals require PDF format between 50KB and 300KB.",
      "Combines multi-page certificates cleanly."
    ]
  },
  {
    slug: "pan-passport-jpg-to-pdf",
    examName: "PAN & Passport JPG to PDF",
    title: "NSDL PAN Card & Passport Seva JPG to PDF Merger Under 300KB",
    description: "Merge front and back ID/address proof photos into one PDF under 300KB for PAN Card and Passport forms.",
    targetKb: 260,
    docExamples: "Aadhaar, Voter ID, Birth Certificate, Passbook",
    rules: [
      "Output PDF strictly under 300KB.",
      "No password protection."
    ]
  },
  {
    slug: "kea-kcet-jpg-to-pdf-converter",
    examName: "KEA KCET / PGCET JPG to PDF",
    title: "KEA KCET & PGCET Document JPG to PDF Merger Under 200KB",
    description: "Combine SSLC marks card, Study Certificate, and RD Caste/Income photos into a single PDF under 200KB for KEA Karnataka.",
    targetKb: 180,
    docExamples: "SSLC Marks Card, 7-Year Study Certificate, Caste/Income Certificate",
    rules: [
      "Keep merged PDF strictly under 200KB for KEA document upload.",
      "Ensure RD numbers and QR codes remain sharp."
    ]
  },
  {
    slug: "epfo-passbook-cheque-jpg-to-pdf",
    examName: "EPFO Passbook & Cheque to PDF",
    title: "Convert Cancelled Cheque or Bank Passbook Photo to PDF Under 300KB",
    description: "Turn mobile photos of your cancelled cheque or bank passbook first page into a clean PDF under 300KB for EPFO PF claims.",
    targetKb: 250,
    docExamples: "Cancelled Cheque, Bank Passbook First Page",
    rules: [
      "Account holder name, account number, and IFSC code must be clearly readable.",
      "Output PDF compressed cleanly under 300KB."
    ]
  },
  {
    slug: "caste-income-certificate-jpg-to-pdf",
    examName: "Caste & Income Certificate to PDF",
    title: "Convert Caste & Income Certificate Photo to PDF Under 100KB",
    description: "Convert mobile-clicked Caste, Income, EWS, or Domicile certificate photos into a single PDF under 100KB.",
    targetKb: 92,
    docExamples: "Caste Certificate, Income Certificate, EWS, Domicile",
    rules: [
      "Output guaranteed under 100KB for strict scholarship and PSC portals.",
      "100% browser-based privacy."
    ]
  },
  {
    slug: "parivahan-driving-license-jpg-to-pdf",
    examName: "Parivahan Driving License JPG to PDF",
    title: "Convert Aadhaar & Age Proof Photos to PDF Under 200KB for Parivahan",
    description: "Merge front and back Aadhaar or 10th marksheet photos into one PDF under 200KB for Sarathi Parivahan.",
    targetKb: 180,
    docExamples: "Aadhaar Front & Back, 10th Marks Card, Form 1A",
    rules: [
      "Sarathi Parivahan requires PDF uploads under 200KB–500KB.",
      "Zero server uploads."
    ]
  }
];