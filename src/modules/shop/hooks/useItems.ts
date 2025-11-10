import { useEffect, useState } from "react";
import { fetchItems } from "@/modules/shop/services/shopApi";
import { Item } from "@/modules/shop/types";

export function useItems() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    fetchItems()
      .then(({ items }) => mounted && setItems(items))
      .catch((e) => mounted && setError(e.message))
      .finally(() => mounted && setLoading(false));
    return () => {
      mounted = false;
    };
  }, []);

  return { items, loading, error };
}
