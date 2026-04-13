export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  popular?: boolean;
}

export interface Restaurant {
  id: number;
  name: string;
  cuisine: string;
  rating: number;
  reviewCount: number;
  priceRange: string;
  deliveryTime: string;
  image: string;
  address: string;
  tags: string[];
  featured?: boolean;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export interface TimeSlot {
  time: string;
  available: boolean;
}
