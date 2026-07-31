export interface SampleImage {
  id: string;
  nameEn: string;
  nameAr: string;
  category: 'portrait' | 'vintage' | 'product' | 'landscape' | 'document' | 'anime';
  url: string;
  descriptionEn: string;
  descriptionAr: string;
  suggestedTools: string[];
}

export const SAMPLE_IMAGES: SampleImage[] = [
  {
    id: 'sample_portrait_1',
    nameEn: 'Low Res Studio Portrait',
    nameAr: 'بورتريه استوديو منخفض الدقة',
    category: 'portrait',
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop',
    descriptionEn: 'Slight motion blur & low DPI. Perfect for GFPGAN Face Restore & 16K Upscale.',
    descriptionAr: 'ضبابية حركة خفيفة ودقة منخفضة. مثالية لترميم الوجه والتكبير بدقة 16K.',
    suggestedTools: ['face_enhance', 'upscale', 'denoise'],
  },
  {
    id: 'sample_product_1',
    nameEn: 'E-Commerce Sneaker Product',
    nameAr: 'منتج حذاء رياضي للتجارة الإلكترونية',
    category: 'product',
    url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop',
    descriptionEn: 'Complex backdrop. Ideal for AI Background Removal & Studio Drop Shadows.',
    descriptionAr: 'خلفية معقدة. مثالي لإزالة الخلفية وإضافة ظلال الاستوديو.',
    suggestedTools: ['bg_remove', 'product_mockup', 'upscale'],
  },
  {
    id: 'sample_vintage_1',
    nameEn: 'Vintage Vintage Portrait',
    nameAr: 'صورة بورتريه كلاسيكية قديمة',
    category: 'vintage',
    url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop',
    descriptionEn: 'Monochrome contrast. Test Vintage Colorizer & Scratch Repair.',
    descriptionAr: 'تباين أحادي اللون. اختبر التلوين الذكي وإصلاح التلف.',
    suggestedTools: ['colorize', 'face_enhance', 'denoise'],
  },
  {
    id: 'sample_landscape_1',
    nameEn: 'Mountain Landscape Sunset',
    nameAr: 'منظر طبيعي للجبّال عند الغروب',
    category: 'landscape',
    url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800&auto=format&fit=crop',
    descriptionEn: 'Overcast sky. Try Sky Replacement, HDR Relighting & 16K Upscaling.',
    descriptionAr: 'سماء غائمة. جرب استوبدال السماء والإضاءة الحيوية وتكبير HD.',
    suggestedTools: ['sky_replace', 'upscale', 'denoise'],
  },
  {
    id: 'sample_document_1',
    nameEn: 'Scanned Text Document',
    nameAr: 'مستند مكتبي ممسوح ضوئياً',
    category: 'document',
    url: 'https://images.unsplash.com/photo-1568667256549-094345857637?q=80&w=800&auto=format&fit=crop',
    descriptionEn: 'Uneven shadows & text skew. Great for OCR Text Extractor & Document Dewarp.',
    descriptionAr: 'ظلال غير متساوية ونصوص مائلة. رائع لاستخراج النصوص بالقارئ OCR.',
    suggestedTools: ['ocr', 'translate', 'denoise'],
  },
];
