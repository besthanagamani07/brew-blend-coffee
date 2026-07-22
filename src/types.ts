/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type MenuCategory = 'hot' | 'cold' | 'milkshakes' | 'desserts' | 'snacks';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  image: string;
  rating: number;
  tag?: string; // e.g., 'Best Seller', 'New', 'Chef Special'
  isHot?: boolean;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  comment: string;
  rating: number;
  date: string;
}

export interface SpecialOffer {
  id: string;
  title: string;
  tagline: string;
  description: string;
  code: string;
  discount: string;
  image: string;
  expiryHours?: number; // For countdown timer
  badge: string; // e.g. "Buy 1 Get 1", "Weekend Only"
}

export interface TableReservation {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  notes?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'interior' | 'drinks' | 'desserts' | 'all';
  image: string;
  description: string;
}
