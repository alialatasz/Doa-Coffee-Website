export type RoastLevel = 'LIGHT' | 'LIGHT_MEDIUM' | 'MEDIUM' | 'MEDIUM_DARK' | 'DARK';
export type GrindSize = 'WHOLE_BEAN' | 'COARSE' | 'MEDIUM' | 'FINE';

export interface Product {
  id: number;
  slug: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  weight_grams: number;
  origin: string;
  variety: string;
  process: string;
  roast_level: RoastLevel;
  altitude?: string;
  tasting_notes?: string;
  image_url?: string;
  created_at?: string;
}

export interface CartItem {
  id: string; // unique item cart key (e.g., productId + grindSize)
  product_id: number;
  name: string;
  price: number;
  quantity: number;
  grind_size: GrindSize;
  image_url?: string;
  origin?: string;
  process?: string;
}

export interface ShippingDetails {
  recipient_name: string;
  phone: string;
  email?: string;
  address: string;
  city: string;
  postal_code: string;
  courier: string;
  service: string;
  shipping_fee: number;
}

export interface CheckoutPayload {
  items: {
    product_id: number;
    quantity: number;
    grind_size: GrindSize;
  }[];
  shippingDetails: ShippingDetails;
}

export interface CheckoutResponse {
  status: 'success' | 'error';
  message?: string;
  data?: {
    order_id: number;
    order_number: string;
    snap_token: string;
    redirect_url: string;
    total_amount: number;
    items_subtotal: number;
    shipping_fee: number;
  };
}
