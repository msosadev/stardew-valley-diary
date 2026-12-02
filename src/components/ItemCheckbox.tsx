import type { ChangeEvent, Dispatch, SetStateAction } from 'react';
import type { BundleItem } from "../types/types";
import ItemImg from "./ItemImg";

type ItemCheckboxProps = {
    item: BundleItem;
    itemsUsed: string[];
    setItemsUsed: Dispatch<SetStateAction<string[]>>;
    itemsLeft: number;
    id: string;
}

function ItemCheckbox({ item, itemsUsed, setItemsUsed, itemsLeft, id }: ItemCheckboxProps) {
    const checked = itemsUsed.includes(item.id);

    function changeHandler(evt: ChangeEvent<HTMLInputElement>) {
        if (evt.target.checked) {
            setItemsUsed(prev => [...prev, item.id]);
        } else {
            setItemsUsed(prev => prev.filter(itemId => itemId !== item.id));
        }
    }

    return (
        <label className="item-checkbox" htmlFor={id}>
            <ItemImg item={item} isStarred={item.isStarred} />
            <input checked={checked} disabled={itemsLeft === 0 && !checked} onChange={changeHandler} type="checkbox" name={id} id={id} />
            {item.label}
        </label>
    )
}

export default ItemCheckbox;