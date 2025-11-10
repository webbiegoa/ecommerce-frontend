import { useCallback, useState } from "react";
import { checkout } from "@/modules/shop/services/shopApi";
import { CheckoutResponse } from "@/modules/shop/types";

export function useCheckout(userId: string) {
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastOrder, setLastOrder] = useState<CheckoutResponse["order"] | null>(null);

  const placeOrder = useCallback(async (discountCode?: string) => {
    setPlacing(true);
    setError(null);
    try {
      const res = await checkout(userId, discountCode);
      setLastOrder(res.order);
      return res.order;
    } catch (e: any) {
      setError(e.message);
      throw e;
    } finally {
      setPlacing(false);
    }
  }, [userId]);

  return { placeOrder, placing, error, lastOrder };
}
