import { Suspense, lazy, useCallback, useMemo } from "react";
import { useItems } from "@/modules/shop/hooks/useItems";
import { useCart } from "@/modules/shop/hooks/useCart";
import { useCheckout } from "@/modules/shop/hooks/useCheckout";
import Loading from "@/common/components/Loading/Loading";
import { Item } from "@/modules/types";
import { toast } from "sonner";

const ItemCard = lazy(
  () => import("@/modules/shop/components/ItemCard/ItemCard")
);
const CartPanel = lazy(
  () => import("@/modules/shop/components/CartPanel/CartPanel")
);

function renderItemCard(item: Item, onAdd: (i: Item) => void) {
  return <ItemCard key={item.id} item={item} onAdd={onAdd} />;
}

export default function ShopPage() {
  const { items, loading: itemsLoading, error: itemsError } = useItems();
  const { cart, add, setQty, userId, refresh } = useCart();
  const {
    placeOrder,
    placing,
    error: checkoutError,
    lastOrder,
  } = useCheckout(userId);

  const onAdd = useCallback(
    async (item: Item) => {
      await add(item, 1);
      toast.success(`${item.name} added to cart`);
    },
    [add]
  );

  const onCheckout = useCallback(
    async (code?: string) => {
      try {
        const order = await placeOrder(code);
        toast.success(`Order #${order.id} placed. Total ₹${order.total}`);
        await refresh();
      } catch (e: any) {
        toast.error(e.message);
      }
    },
    [placeOrder, refresh]
  );

  const grid = useMemo(() => {
    if (itemsLoading) return <Loading />;
    if (itemsError) return <div className="text-red-600">{itemsError}</div>;
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((i) => renderItemCard(i, onAdd))}
      </div>
    );
  }, [itemsLoading, itemsError, items, onAdd]);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Store</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Suspense fallback={<Loading />}>{grid}</Suspense>
        </div>
        <div className="lg:col-span-1">
          <Suspense fallback={<Loading />}>
            <CartPanel
              items={cart}
              onQty={setQty}
              onCheckout={onCheckout}
              placing={placing}
            />
          </Suspense>
          {checkoutError && (
            <div className="text-red-600 mt-2 text-sm">{checkoutError}</div>
          )}
          {lastOrder && (
            <div className="text-sm text-neutral-700 mt-3">
              Last order: #{lastOrder.id}. Total ₹{lastOrder.total}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
