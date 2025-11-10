import { Item } from "@/modules/types";
import Button from "@/common/components/Button/Button";

type Props = {
  item: Item;
  onAdd: (item: Item) => void;
};

export default function ItemCard({ item, onAdd }: Props) {
  return (
    <div className="rounded-xl border p-4 flex flex-col gap-3">
      <img
        src={item.imageUrl || "/placeholder.png"}
        alt={item.name}
        className="h-36 w-full object-cover rounded-lg"
      />
      <div className="flex items-center justify-between">
        <div>
          <div className="font-semibold">{item.name}</div>
          <div className="text-sm text-neutral-600">₹{item.price}</div>
        </div>
        <Button onClick={() => onAdd(item)}>Add</Button>
      </div>
    </div>
  );
}
