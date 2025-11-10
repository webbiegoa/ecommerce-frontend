export type Item = {
  id: number;
  name: string;
  price: number;
  imageUrl?: string;
};

export type CartItem = Item & { qty: number };

export type CheckoutResponse = {
  order: {
    id: number;
    userId: string;
    items: CartItem[];
    subtotal: number;
    discountPct: number;
    discountAmount: number;
    total: number;
    discountCode?: string;
  };
};
