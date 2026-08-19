export interface Article {
  id: string;
  title: string;
  slug?: string;
  excerpt: string;
  summary?: string;
  content: string;
  category: string;
  tags: string[];
  coverImage: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  readTimeMinutes?: number;
  readingTimeMinutes?: number;
  publishDate: string;
  viewsCount: number;
  likesCount?: number;
  featured?: boolean;
  tableOfContents?: string[];
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: string;
  imageUrl?: string;
  url?: string;
  description: string;
  location: string;
  date?: string;
  year?: string;
  specs?: string;
  dimensions?: string;
  photographer?: string;
  tags?: string[];
  featured?: boolean;
}

export interface BookSubMenuItem {
  id: string;
  title: string;
  categoryName: string;
  leftPage: {
    heading: string;
    description: string;
    image: string;
    badge: string;
    keyPoints: string[];
  };
  rightPage: {
    linksTitle: string;
    items: {
      title: string;
      desc: string;
      iconName?: string;
      linkAction: string;
      badge?: string;
    }[];
    featuredQuote: string;
  };
}

export interface CorporateInquiry {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  subject: string;
  message: string;
  department: 'سرمایه‌گذاری' | 'توسعه پروژه‌ها' | 'روابط عمومی' | 'فناوری و هوش مصنوعی' | 'همکاری تجاری';
  date: string;
  status: 'pending' | 'reviewed' | 'resolved';
}

export interface HoldingStat {
  id: string;
  label: string;
  value: string;
  change: string;
  subtext: string;
  iconName: string;
}

export type ActiveTab = 'home' | 'articles' | 'gallery' | 'holding' | 'investors' | 'contact' | 'admin';
