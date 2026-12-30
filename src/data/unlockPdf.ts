export interface UnlockPdfPreset {
  slug: string;
  name: string;
  title: string;
  description: string;
  passwordHint: string;
  rules: string[];
}

export const UNLOCK_PDF_PRESETS: UnlockPdfPreset[] = [
  {
    slug: "unlock-aadhaar-pdf-password",
    name: "Unlock E-Aadhaar PDF Password",
    title: "Remove Password from E-Aadhaar PDF Online Free (Permanent Unlock)",
    description: "Permanently remove the 8-character password from your UIDAI E-Aadhaar PDF locally on your phone so you can upload it to EPFO, PAN, and exam portals.",
    passwordHint: "E-Aadhaar Password Format: First 4 letters of your Name in CAPITAL + Year of Birth (YYYY). Example: RAVI1998",
    rules: [
      "Enter your 8-character Aadhaar PDF password once to save an unlocked copy.",
      "100% client-side processing — your Aadhaar file and password never leave your device.",
      "Essential before uploading Aadhaar PDF to EPFO, Passport Seva, or NSDL PAN portals."
    ]
  },
  {
    slug: "unlock-bank-statement-pdf",
    name: "Unlock Bank Statement / Passbook PDF",
    title: "Remove Password from Bank Statement & Passbook PDF Online Free",
    description: "Unlock password-protected SBI, HDFC, ICICI, Axis, and Canara Bank statement PDFs cleanly for EPFO claims and loan applications.",
    passwordHint: "Common Bank PDF Passwords: Your Customer ID, Account Number, Mobile Number, or Date of Birth (DDMMYYYY).",
    rules: [
      "Removes password protection permanently so portals and printers can open it.",
      "Zero server uploads — safe for confidential financial statements."
    ]
  },
  {
    slug: "remove-pdf-password-online",
    name: "Remove PDF Password Permanently",
    title: "Unlock Password-Protected PDF Online Free (No Server Upload)",
    description: "Remove open password restrictions from any PDF file instantly inside your browser on mobile or PC.",
    passwordHint: "Enter the current document password once to export an unlocked PDF.",
    rules: [
      "Requires knowing the current password of the PDF.",
      "Outputs a clean, unlocked standard PDF ready for portal upload."
    ]
  },
  {
    slug: "unlock-epfo-passbook-pdf",
    name: "Unlock EPFO / PF Passbook PDF",
    title: "Unlock PDF for EPFO PF Claim & KYC Upload Online Free",
    description: "Remove password from bank passbook or Aadhaar PDF before uploading on the EPFO UAN member portal.",
    passwordHint: "EPFO rejects encrypted PDFs — unlock your passbook or Aadhaar PDF here first.",
    rules: [
      "EPFO Member Portal throws an error if you upload a password-protected PDF.",
      "Unlock your PDF here and optionally compress it under 300KB."
    ]
  },
  {
    slug: "unlock-pan-card-epdf",
    name: "Unlock e-PAN Card PDF (NSDL / UTI)",
    title: "Remove Password from e-PAN Card PDF Online Free (DDMMYYYY)",
    description: "Permanently unlock your downloaded NSDL or UTIITSL e-PAN Card PDF so you can print or upload it anywhere.",
    passwordHint: "e-PAN PDF Password Format: Your full Date of Birth in DDMMYYYY format (Example: 15081999).",
    rules: [
      "Password is your Date of Birth (DDMMYYYY) without slashes or dashes.",
      "Saves a permanent password-free copy on your device."
    ]
  },
  {
    slug: "unlock-salary-slip-payslip-pdf",
    name: "Unlock Salary Slip / Payslip PDF",
    title: "Unlock Password-Protected Salary Slip & Form-16 PDF Online",
    description: "Remove password protection from monthly payslips and Form-16 PDFs locally in your browser.",
    passwordHint: "Usually your Employee ID, PAN number in caps, or Date of Birth.",
    rules: [
      "100% browser-based privacy for payroll documents.",
      "Instant download with zero watermarks."
    ]
  },
  {
    slug: "unlock-credit-card-statement-pdf",
    name: "Unlock Credit Card Statement PDF",
    title: "Remove Password from Credit Card Statement PDF Online Free",
    description: "Unlock HDFC, SBI Card, ICICI, and Axis credit card statement PDFs safely on your own device.",
    passwordHint: "Typically first 4 letters of your name + DDMM of birth.",
    rules: [
      "No data is transmitted over the internet.",
      "Outputs standard unlocked PDF."
    ]
  },
  {
    slug: "unlock-pdf-for-govt-portal",
    name: "Unlock PDF for Govt Exam Portals",
    title: "Unlock Encrypted PDF for SSC, UPSC, KPSC & Scholarship Portals",
    description: "Fix 'Encrypted or password-protected PDF not allowed' upload errors on Indian government portals.",
    passwordHint: "Unlock certificates, Aadhaar, or bank passbooks before portal submission.",
    rules: [
      "Government portals block encrypted PDFs for automated verification.",
      "Creates an unencrypted standard PDF in seconds."
    ]
  },
  {
    slug: "unlock-sbi-hdfc-icici-statement-pdf",
    name: "Unlock SBI, HDFC & ICICI Bank Statement PDF",
    title: "Unlock SBI, HDFC, ICICI & Canara Bank Statement PDF Online Free",
    description: "Permanently remove password protection from Indian bank statement PDFs locally on your phone.",
    passwordHint: "SBI: Last 5 digits of Account No + DDMMYY of birth | HDFC: Customer ID | ICICI: First 4 letters of name + DDMM.",
    rules: [
      "100% browser-based decryption — bank statements never leave your device.",
      "Saves a permanently unlocked PDF ready for EPFO or loan portals."
    ]
  },
  {
    slug: "unlock-cams-kfintech-cas-pdf",
    name: "Unlock CAMS / KFintech Mutual Fund CAS PDF",
    title: "Remove Password from CAMS & KFintech CAS Statement PDF Online",
    description: "Unlock Consolidated Account Statement (CAS) PDFs locally in your browser with zero server uploads.",
    passwordHint: "Usually the password you created while requesting the CAS email statement.",
    rules: [
      "Zero server uploads — safe for portfolio statements.",
      "Outputs an unlocked PDF copy."
    ]
  },
  {
    slug: "unlock-electricity-gas-bill-pdf",
    name: "Unlock Utility / Electricity Bill PDF for Address Proof",
    title: "Unlock BESCOM / Electricity & Gas Bill PDF for Passport & PAN KYC",
    description: "Remove password protection from downloaded utility bill PDFs before uploading as address proof.",
    passwordHint: "Usually your Consumer Number, Account ID, or registered mobile number.",
    rules: [
      "Passport Seva and PAN portals reject password-protected address proof PDFs.",
      "Unlocks instantly in your browser."
    ]
  }
];