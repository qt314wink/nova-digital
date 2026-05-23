export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  featured_image: string | null;
  author: string;
  tags: string[];
  published: boolean;
  created_at: string;
  updated_at: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  location: string;
  event_date: string;
  image: string | null;
  ticket_url: string | null;
  capacity: number | null;
  created_at: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string | null;
  file_url: string | null;
  category: string;
  featured: boolean;
  created_at: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  avatar: string | null;
  created_at: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  caption: string | null;
  category: string | null;
  display_order: number;
  created_at: string;
}

export interface ShowcaseItem {
  id: string;
  title: string;
  description: string;
  image: string | null;
  category: string;
  client: string | null;
  completion_date: string | null;
  demoUrl?: string | null;
  created_at: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface NavItem {
  label: string;
  href: string;
  icon?: string;
}
