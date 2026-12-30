export interface FormatPreset {
  slug: string;
  name: string;
  title: string;
  description: string;
  fromFormat: string;
  toMime: 'image/jpeg' | 'image/png' | 'image/webp';
  toExt: 'jpg' | 'png' | 'webp';
  rules: string[];
}

export const FORMAT_PRESETS: FormatPreset[] = [
  {
    slug: "png-to-jpg-converter",
    name: "PNG to JPG Converter",
    title: "Convert PNG to JPG Online Free (Mobile Screenshot to Exam JPG)",
    description: "Convert PNG screenshots and photos to standard JPG/JPEG format instantly on your phone for SSC, UPSC, IBPS, and PAN Card uploads.",
    fromFormat: "PNG",
    toMime: "image/jpeg",
    toExt: "jpg",
    rules: [
      "Indian government exam portals (SSC, UPSC, NTA, IBPS) strictly accept JPG/JPEG and reject PNG screenshots.",
      "Transparent areas are automatically filled with pure white background.",
      "100% private — all conversions run locally inside your browser."
    ]
  },
  {
    slug: "webp-to-jpg-converter",
    name: "WEBP to JPG Converter",
    title: "Convert WEBP to JPG Online Free (WhatsApp & Web Image Fix)",
    description: "Turn downloaded WEBP images into universal JPG files compatible with all government forms and mobile galleries.",
    fromFormat: "WEBP",
    toMime: "image/jpeg",
    toExt: "jpg",
    rules: [
      "WhatsApp Web and modern browsers often save photos in .webp format, which portal uploaders do not support.",
      "Converts instantly to standard .jpg without losing clarity."
    ]
  },
  {
    slug: "jpg-to-png-converter",
    name: "JPG to PNG Converter",
    title: "Convert JPG to PNG Online Free (Lossless High Quality)",
    description: "Convert JPEG/JPG photos into lossless PNG format for documents, presentations, and graphic uploads.",
    fromFormat: "JPG",
    toMime: "image/png",
    toExt: "png",
    rules: [
      "Lossless PNG compression preserves sharp text and signature edges.",
      "Zero watermarks and zero server uploads."
    ]
  },
  {
    slug: "jpg-to-webp-converter",
    name: "JPG to WEBP Converter",
    title: "Convert JPG to WEBP Online Free (Ultra-Fast Web Image)",
    description: "Compress and convert JPG images into next-gen WEBP format with 30–50% smaller file size.",
    fromFormat: "JPG",
    toMime: "image/webp",
    toExt: "webp",
    rules: [
      "Ideal for fast-loading websites, blogs, and online portfolios.",
      "Adjustable quality slider built in."
    ]
  },
  {
    slug: "png-to-webp-converter",
    name: "PNG to WEBP Converter",
    title: "Convert PNG to WEBP Online Free (With Transparency Support)",
    description: "Convert heavy PNG files to lightweight WEBP format while keeping transparent backgrounds intact.",
    fromFormat: "PNG",
    toMime: "image/webp",
    toExt: "webp",
    rules: [
      "Preserves transparent alpha backgrounds.",
      "Significantly reduces file size compared to PNG."
    ]
  },
  {
    slug: "webp-to-png-converter",
    name: "WEBP to PNG Converter",
    title: "Convert WEBP to PNG Online Free (Instant Browser Tool)",
    description: "Change WEBP images into widely supported PNG format in one click on mobile or PC.",
    fromFormat: "WEBP",
    toMime: "image/png",
    toExt: "png",
    rules: [
      "Compatible with all older image editors and office software.",
      "Processed 100% offline in your browser."
    ]
  },
  {
    slug: "jpeg-to-jpg-converter",
    name: "JPEG to JPG Converter",
    title: "Convert JPEG to JPG Extension Online Free (Portal Upload Fix)",
    description: "Change .jpeg, .jfif, or .bmp files into standard .jpg format required by strict government recruitment portals.",
    fromFormat: "JPEG / JFIF",
    toMime: "image/jpeg",
    toExt: "jpg",
    rules: [
      "Some legacy portals check the exact .jpg extension and reject .jfif or .png files.",
      "Outputs a clean standard .jpg file ready for immediate upload."
    ]
  },
  {
    slug: "screenshot-to-jpg-converter",
    name: "Mobile Screenshot to JPG",
    title: "Convert Mobile Screenshot to JPG Online Free for Govt Forms",
    description: "Turn phone screenshots (PNG) into valid JPG files ready for exam forms, fee receipts, and ID uploads.",
    fromFormat: "Screenshot (PNG)",
    toMime: "image/jpeg",
    toExt: "jpg",
    rules: [
      "Android and iPhone screenshots are saved as PNG by default.",
      "Convert to JPG here before resizing to your target KB limit."
    ]
  },
  {
    slug: "bmp-to-jpg-converter",
    name: "BMP to JPG Converter",
    title: "Convert BMP to JPG Online Free (Scanner Image Fix)",
    description: "Convert heavy uncompressed BMP scanner files into lightweight JPG images ready for exam portals.",
    fromFormat: "BMP",
    toMime: "image/jpeg",
    toExt: "jpg",
    rules: [
      "Desktop scanners often save photos and signatures as .bmp, which online portals block.",
      "Converts instantly to standard .jpg with smaller file size."
    ]
  },
  {
    slug: "whatsapp-image-to-jpg-converter",
    name: "WhatsApp Image to JPG Converter",
    title: "Convert WhatsApp Downloaded Image (WEBP/JPEG) to JPG Online",
    description: "Fix 'Unsupported file type' errors when uploading photos or documents received on WhatsApp.",
    fromFormat: "WhatsApp Image",
    toMime: "image/jpeg",
    toExt: "jpg",
    rules: [
      "WhatsApp Web downloads often save in .webp format.",
      "Outputs a clean standard .jpg file accepted by all government portals."
    ]
  },
  {
    slug: "photo-to-jpeg-for-govt-form",
    name: "Convert Photo to JPEG for Govt Forms",
    title: "Convert Any Image to Standard JPEG / JPG for Exam Portals",
    description: "Turn PNG, WEBP, or BMP photos into compliant JPEG format for SSC, UPSC, IBPS, and PAN portals.",
    fromFormat: "PNG / WEBP / BMP",
    toMime: "image/jpeg",
    toExt: "jpg",
    rules: [
      "Fills transparent backgrounds with pure white automatically.",
      "100% browser-based privacy."
    ]
  }
];