/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  images: string[];
  sizes: string[];
  colors: string[];
  boutiqueId: string;
  boutiqueName: string;
  category: string;
  rating: number;
  ratingCount: number;
  reviews: Review[];
  isAvailable: boolean;
}

export interface Review {
  id: string;
  userName: string;
  userAvatar: string;
  rating: number;
  date: string;
  comment: string;
}

export interface Boutique {
  id: string;
  name: string;
  username: string;
  logo: string;
  coverImage: string;
  isVerified: boolean;
  bio: string;
  location: string;
  followersCount: number;
  followingCount: number;
  rating: number;
  ratingCount: number;
  coordinates: {
    lat: number;
    lng: number;
  };
  highlights: Highlight[];
  primaryCategory?: string; // Men's Fashion, Women's Fashion, Kids, Unisex, Shoes, Bags, Accessories, Luxury, Sportswear, Tailoring
}

export interface Highlight {
  id: string;
  title: string;
  coverImage: string;
  storyImages: string[];
}

export interface Story {
  id: string;
  boutiqueId: string;
  boutiqueName: string;
  boutiqueLogo: string;
  imageUrl: string;
  timestamp: string; // e.g. "2h ago"
  isViewed?: boolean;
  likesCount?: number;
}

export interface Message {
  id: string;
  senderId: string; // "user" or boutiqueId
  senderName: string;
  text: string;
  timestamp: string;
  imageUrl?: string;
  storyReplyId?: string;
  storyReplyImage?: string;
  productCard?: {
    id: string;
    name: string;
    price: number;
    image: string;
  };
}

export interface Chat {
  boutiqueId: string;
  boutiqueName: string;
  boutiqueLogo: string;
  isVerified: boolean;
  messages: Message[];
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
}

export interface Notification {
  id: string;
  type: 'follow' | 'new_stock' | 'message' | 'story_reply' | 'system';
  title: string;
  body: string;
  timestamp: string;
  isUnread: boolean;
  boutiqueId?: string;
  boutiqueName?: string;
  boutiqueLogo?: string;
  productId?: string;
  productImage?: string;
}

export interface TokenCategory {
  name: string;
  description: string;
  tokens: Array<{
    name: string;
    value: string;
    description: string;
    cssProperty?: string;
  }>;
}
