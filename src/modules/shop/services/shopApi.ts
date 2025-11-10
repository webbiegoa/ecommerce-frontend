import { Item, CartItem, CheckoutResponse } from "@/modules/types";

const API_BASE = import.meta.env.VITE_API_BASE ?? ""; // e.g. http://localhost:4000
console.log("API"+API_BASE);
export async function fetchItems(): Promise<{ items: Item[] }> {
  const res = await fetch(`${API_BASE}/api/items`);
  if (!res.ok) throw new Error("Failed to fetch items");
  return res.json();
}

export async function addToCart(userId: string, item: Item, qty = 1): Promise<{ userId: string; cart: CartItem[] }> {
  const res = await fetch(`${API_BASE}/api/cart/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId, item: { ...item, qty } })
  });
  if (!res.ok) throw new Error("Failed to add to cart");
  return res.json();
}

export async function updateQty(userId: string, itemId: number, qty: number): Promise<{ userId: string; cart: CartItem[] }> {
  const res = await fetch(`${API_BASE}/api/cart/update-qty`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId, itemId, qty })
  });
  if (!res.ok) throw new Error("Failed to update qty");
  return res.json();
}

export async function getCart(userId: string): Promise<{ userId: string; cart: CartItem[] }> {
  const res = await fetch(`${API_BASE}/api/cart/${userId}`);
  if (!res.ok) throw new Error("Failed to fetch cart");
  return res.json();
}

export async function checkout(userId: string, discountCode?: string): Promise<CheckoutResponse> {
  const res = await fetch(`${API_BASE}/api/checkout`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(discountCode ? { userId, discountCode } : { userId })
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body?.error || "Checkout failed");
  }
  return res.json();
}
