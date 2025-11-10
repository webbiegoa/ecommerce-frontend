import { CartItem } from "@/modules/shop/types";
import Button from "@/common/components/Button/Button";
import { formatINR } from "@/common/utils/currency";

type Props = {
  items: CartItem[];
  onQty: (id: number, qty: number) => void;
  onCheckout: (code?: string) => void;
  placing: boolean;
};

function sum(items: CartItem[]) {
  return items.reduce((s, i) => s + i.price * i.qty, 0);
}

function renderRow(item: CartItem, onQty: Props["onQty"]) {
  return (
    <div key={item.id} className="flex items-center justify-between py-2">
      <div className="truncate">{item.name}</div>
      <div className="flex items-center gap-2">
        <input
          type="number"
          min={0}
          value={item.qty}
          onChange={(e) => onQty(item.id, Number(e.target.value))}
          className="w-16 rounded border px-2 py-1"
        />
        <div className="w-20 text-right">₹{item.price * item.qty}</div>
      </div>
    </div>
  );
}

export default function CartPanel({ items, onQty, onCheckout, placing }: Props) {
  const total = sum(items);

  return (
    <div className="rounded-xl border p-4">
      <h3 className="font-semibold mb-2">Cart</h3>
      <div className="divide-y">
        {items.length ? items.map((i) => renderRow(i, onQty)) : <div className="text-sm text-neutral-500 py-4">Cart is empty</div>}
      </div>
      <div className="flex items-center justify-between border-t mt-4 pt-3">
        <div className="font-semibold">Total</div>
        <div className="font-semibold">{formatINR(total)}</div>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <input id="discount" name="discount" placeholder="Discount code" className="flex-1 rounded border px-3 py-2" />
        <Button disabled={placing} onClick={() => {
          const code = (document.getElementById("discount") as HTMLInputElement)?.value?.trim();
          onCheckout(code || undefined);
        }}>
          {placing ? "Placing…" : "Checkout"}
        </Button>
      </div>
    </div>
  );
}
