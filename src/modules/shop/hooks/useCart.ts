import { useCallback, useEffect, useState } from "react";
import { addToCart, getCart, updateQty } from "@/modules/shop/services/shopApi";
import { CartItem, Item } from "@/modules/shop/types";

const USER_ID = "demo-user"; // replace with auth later

export function useCart() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const { cart } = await getCart(USER_ID);
      setCart(cart);
      setError(null);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const add = useCallback(async (item: Item, qty = 1) => {
    const res = await addToCart(USER_ID, item, qty);
    setCart(res.cart);
  }, []);

  const setQty = useCallback(async (itemId: number, qty: number) => {
    const res = await updateQty(USER_ID, itemId, qty);
    setCart(res.cart);
  }, []);

  return { cart, add, setQty, refresh, loading, error, userId: USER_ID };
}
