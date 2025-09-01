export interface StoreTheme {
  name: string;
  description: string;
  primary: string;
  secondary: string;
  accent: string;
}

export interface FontPairing {
  name: string;
  description: string;
  display: string;
  body: string;
}

export interface KeralaIcon {
  name: string;
  src: any; // This allows for both string and ImageMetadata types
}

export interface FeatureBadge {
  name: string;
  color: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface Testimonial {
  name: string;
  rating: number;
  text: string;
}

export interface Milestone {
  date: string;
  milestone: string;
}

export interface StoreData {
  storeName: string;
  tagline: string;
  logo: string | null;
  bannerImage: string | null;
  theme: StoreTheme;
  fontPairing: FontPairing;
  fontSize: "regular" | "large";
  backgroundPattern: string;
  selectedIcon: KeralaIcon;
  about: string;
  welcomeMessage: string;
  highlightProduct: string;
  photoGallery: string[];
  miniBlog: string;
  layout: "grid" | "list";
  selectedBadges: FeatureBadge[];
  productNotes: Record<string, string>;
  phone: string;
  whatsapp: string;
  instagram: string;
  facebook: string;
  showShopHours: boolean;
  shopHours: string;
  orderInstructions: string;
  faqs: FAQ[];
  testimonials: Testimonial[];
  socialProof: string;
  portfolioMilestones: Milestone[];
  announcement: string;
  showAnnouncement: boolean;
}

export interface PresetTemplate {
  name: string;
  description: string;
  data: Partial<StoreData>;
}
