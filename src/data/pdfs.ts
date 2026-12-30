export interface PdfPreset {
  slug: string;
  examName: string;
  title: string;
  description: string;
  maxKb: number;
  targetKb: number;
  docExamples: string;
  rules: string[];
}

export const PDF_PRESETS: PdfPreset[] = [
  {
    slug: "compress-pdf-to-100kb",
    examName: "Compress PDF to 100KB",
    title: "Compress PDF to 100KB Online Free (Mobile & Govt Form Ready)",
    description: "Reduce PDF file size under 100KB cleanly without uploading your documents to any server. Ideal for SSC, State PSC, and scholarship portals.",
    maxKb: 100,
    targetKb: 92,
    docExamples: "Caste Certificate, Income Certificate, Domicile, ID Proof",
    rules: [
      "Output PDF is guaranteed strictly under 100KB.",
      "100% browser-based privacy — zero server uploads.",
      "Optimized for readable text on government upload portals."
    ]
  },
  {
    slug: "compress-pdf-to-200kb",
    examName: "Compress PDF to 200KB",
    title: "Compress PDF to 200KB Online Free for Exam & Portal Uploads",
    description: "Shrink PDF marksheets, degrees, and certificates under 200KB instantly on your phone.",
    maxKb: 200,
    targetKb: 185,
    docExamples: "10th & 12th Marksheets, Graduation Degree, Aadhaar PDF",
    rules: [
      "Output PDF compressed cleanly below 200KB.",
      "Maintains sharp readability for verification officers."
    ]
  },
  {
    slug: "compress-pdf-to-300kb",
    examName: "Compress PDF to 300KB",
    title: "Compress PDF to 300KB Online Free (UPSC / Passport / EPFO)",
    description: "Reduce multi-page PDF documents under 300KB for UPSC DAF, Passport Seva, and EPFO claims.",
    maxKb: 300,
    targetKb: 280,
    docExamples: "UPSC DAF Documents, Passbook PDF, Multi-Page Certificates",
    rules: [
      "Strictly under 300KB limit.",
      "Works offline inside your phone browser."
    ]
  },
  {
    slug: "compress-pdf-to-50kb",
    examName: "Compress PDF to 50KB",
    title: "Compress PDF to 50KB Online Free (Ultra-Light PDF Reducer)",
    description: "Compress single-page PDF receipts or declarations under 50KB for strict portal limits.",
    maxKb: 50,
    targetKb: 46,
    docExamples: "Single-Page Receipt, Self-Declaration, Challan PDF",
    rules: [
      "Output compressed strictly under 50KB.",
      "Best suited for 1-page documents."
    ]
  },
  {
    slug: "ssc-pdf-compressor",
    examName: "SSC Document PDF Compressor",
    title: "SSC PDF Compressor 100KB to 300KB Online (CGL, CHSL, GD, MTS)",
    description: "Compress educational certificates and category PDFs for SSC OTR and document verification.",
    maxKb: 200,
    targetKb: 180,
    docExamples: "Matriculation Certificate, EWS/OBC/SC/ST Certificate",
    rules: [
      "Format must be standard PDF (.pdf).",
      "Keep file size between 100KB and 200KB for smooth portal upload."
    ]
  },
  {
    slug: "upsc-daf-pdf-compressor",
    examName: "UPSC PDF Compressor (200KB / 300KB)",
    title: "UPSC PDF Compressor Under 200KB & 300KB Online (CSE / NDA / CDS)",
    description: "Reduce PDF size for UPSC OTR, Prelims, and DAF certificate uploads without losing text clarity.",
    maxKb: 300,
    targetKb: 275,
    docExamples: "Age Proof, Educational Qualification, Caste/PwBD Certificate",
    rules: [
      "UPSC OTR & DAF PDF uploads typically require files under 200KB or 300KB.",
      "Ensure all seals and roll numbers remain clearly legible."
    ]
  },
  {
    slug: "neet-ug-pdf-compressor",
    examName: "NTA NEET UG PDF Compressor",
    title: "NEET UG PDF Compressor 50KB to 300KB Online (Category & PwBD PDF)",
    description: "Compress Category, PwBD, and Citizenship certificates to 50KB–300KB for NTA NEET UG registration.",
    maxKb: 300,
    targetKb: 220,
    docExamples: "Category Certificate (SC/ST/OBC-NCL/EWS), PwBD Certificate",
    rules: [
      "NTA NEET PDF uploads require size strictly between 50KB and 300KB.",
      "Must be in PDF format only."
    ]
  },
  {
    slug: "jee-main-pdf-compressor",
    examName: "NTA JEE Main PDF Compressor",
    title: "JEE Main PDF Compressor 50KB to 300KB Online",
    description: "Shrink category and PwD certificates to 50KB–300KB for NTA JEE Main application forms.",
    maxKb: 300,
    targetKb: 220,
    docExamples: "Category Certificate, Class 10/12 Certificate",
    rules: [
      "File size between 50KB and 300KB.",
      "PDF format only."
    ]
  },
  {
    slug: "kpsc-pdf-compressor",
    examName: "KPSC Document PDF Compressor",
    title: "KPSC PDF Compressor Under 200KB Online (Karnataka PSC)",
    description: "Compress SSLC marks card, Rural/Kannada Medium, and Caste/Income certificates under 200KB for KPSC.",
    maxKb: 200,
    targetKb: 180,
    docExamples: "SSLC Marks Card, Caste & Income Certificate, Rural Certificate",
    rules: [
      "Keep scanned certificate PDFs under 200KB.",
      "Ensure RD number and barcode on Nadakacheri certificates stay crisp."
    ]
  },
  {
    slug: "pan-card-nsdl-pdf-compressor",
    examName: "PAN Card (NSDL) PDF Compressor",
    title: "NSDL PAN Card Supporting Document PDF Compressor Under 300KB",
    description: "Compress Aadhaar, Voter ID, or Birth Certificate PDF under 300KB for NSDL / Protean PAN Card application.",
    maxKb: 300,
    targetKb: 260,
    docExamples: "Aadhaar Card PDF, Voter ID, Driving License",
    rules: [
      "Supporting POI/POA PDF must be strictly under 300KB.",
      "Do not upload password-protected PDFs."
    ]
  },
  {
    slug: "epfo-pf-claim-pdf-compressor",
    examName: "EPFO PF Claim PDF Compressor",
    title: "EPFO PDF Compressor Under 500KB / 300KB (Cheque & Passbook PDF)",
    description: "Reduce cancelled cheque or bank passbook PDF size cleanly for EPFO UAN member portal uploads.",
    maxKb: 300,
    targetKb: 260,
    docExamples: "Cancelled Cheque, Bank Passbook First Page, Form 15G",
    rules: [
      "IFSC code, account number, and holder name must be clearly readable.",
      "PDF format under 300KB–500KB."
    ]
  },
  {
    slug: "scholarship-nsp-pdf-compressor",
    examName: "NSP & SSP Scholarship PDF Compressor",
    title: "Scholarship Portal PDF Compressor Under 200KB (NSP / SSP Karnataka)",
    description: "Compress income certificate, bonafide, and previous marksheet PDFs under 200KB for NSP & SSP.",
    maxKb: 200,
    targetKb: 175,
    docExamples: "Income Certificate, Previous Year Marksheet, Bonafide Certificate",
    rules: [
      "Most scholarship portals strictly enforce a 200KB PDF limit.",
      "100% private on your phone."
    ]
  },
  {
    slug: "ibps-sbi-pdf-compressor",
    examName: "IBPS & SBI PDF Compressor",
    title: "IBPS & SBI Document PDF Compressor Under 200KB / 500KB",
    description: "Compress educational and caste certificates for IBPS PO, Clerk, and SBI document upload.",
    maxKb: 200,
    targetKb: 185,
    docExamples: "Graduation Marksheet, Caste Certificate, Scribe Declaration",
    rules: [
      "Keep PDF size under 200KB for fast upload.",
      "Standard unencrypted PDF format."
    ]
  },
  {
    slug: "passport-seva-pdf-compressor",
    examName: "Passport Seva PDF Compressor",
    title: "Passport Seva Document PDF Compressor Under 300KB",
    description: "Shrink address and birth proof PDFs under 300KB for Indian Passport Seva online submission.",
    maxKb: 300,
    targetKb: 270,
    docExamples: "Aadhaar Card, PAN Card, 10th Certificate, Electricity Bill",
    rules: [
      "Self-attested document scans should be compressed under 300KB.",
      "Clear black-and-white or color PDF."
    ]
  },
  {
    slug: "compress-pdf-to-150kb",
    examName: "Compress PDF to 150KB",
    title: "Compress PDF to 150KB Online Free (Exact KB Target)",
    description: "Reduce PDF size to exact 150KB on mobile without losing readability.",
    maxKb: 150,
    targetKb: 140,
    docExamples: "Marksheets, ID Cards, Application Forms",
    rules: [
      "Output guaranteed under 150KB.",
      "Processed 100% offline in your browser."
    ]
  },
  {
    slug: "kea-kcet-pgcet-pdf-compressor",
    examName: "KEA KCET / PGCET PDF Compressor",
    title: "KEA KCET & PGCET Document PDF Compressor Under 150KB / 200KB",
    description: "Compress SSLC marks card, Study Certificate, and Caste/Income PDFs under 150KB–200KB for KEA Karnataka verification.",
    maxKb: 150,
    targetKb: 135,
    docExamples: "SSLC Marks Card, 7-Year Study Certificate, Nadakacheri RD Certificate",
    rules: [
      "Keep scanned certificate PDFs under 150KB–200KB.",
      "Ensure RD certificate number and QR code remain clearly legible."
    ]
  },
  {
    slug: "gate-cuet-pdf-compressor",
    examName: "GATE & CUET Certificate PDF Compressor",
    title: "GATE & NTA CUET Category Certificate PDF Compressor (10KB–300KB)",
    description: "Compress OBC-NCL, EWS, SC/ST, and PwD certificate PDFs between 10KB and 300KB for GATE and CUET forms.",
    maxKb: 300,
    targetKb: 220,
    docExamples: "Category Certificate, PwD Certificate, Provisional Degree PDF",
    rules: [
      "NTA CUET and GATE portals require PDF files strictly under 300KB.",
      "100% browser-based privacy — zero server uploads."
    ]
  },
  {
    slug: "parivahan-driving-license-pdf-compressor",
    examName: "Parivahan Driving License PDF Compressor",
    title: "Sarathi Parivahan PDF Compressor Under 200KB (Age & Address Proof)",
    description: "Shrink Aadhaar, Birth Certificate, or Form-1A medical certificate PDF under 200KB for Parivahan portal.",
    maxKb: 200,
    targetKb: 175,
    docExamples: "Aadhaar PDF, 10th Marks Card, Form 1A Medical Certificate",
    rules: [
      "Sarathi Parivahan limits document uploads to 200KB–500KB in PDF format.",
      "Unlock password-protected Aadhaar PDFs first using Tool #08."
    ]
  },
  {
    slug: "caste-income-certificate-pdf-compressor",
    examName: "Caste & Income Certificate PDF Compressor",
    title: "Compress Caste & Income Certificate PDF Under 100KB Online Free",
    description: "Reduce Nadakacheri, e-District, and MahaOnline Caste/Income certificate PDFs under 100KB cleanly.",
    maxKb: 100,
    targetKb: 90,
    docExamples: "Caste Certificate, Income Certificate, EWS Certificate, Domicile",
    rules: [
      "Output PDF guaranteed strictly under 100KB.",
      "Preserves digital signature tick mark and barcode clarity."
    ]
  },
  {
    slug: "compress-pdf-to-250kb",
    examName: "Compress PDF to 250KB",
    title: "Compress PDF to 250KB Online Free (Exact KB Target)",
    description: "Reduce multi-page marksheet or ID proof PDFs under 250KB instantly on your mobile phone.",
    maxKb: 250,
    targetKb: 230,
    docExamples: "Marksheets, Degree Certificates, Bank Passbook PDF",
    rules: [
      "Output guaranteed under 250KB.",
      "Processed 100% offline in your browser."
    ]
  }
];