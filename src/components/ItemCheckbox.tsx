import { Bundle, BundleItem } from "../types/types";
import ItemImg from "./ItemImg";
import type { Dispatch, SetStateAction } from 'react';

type ItemCheckboxProps = {
    item: BundleItem;
    itemsUsed: string[];
    setItemsUsed: Dispatch<SetStateAction<string[]>>;
    itemsLeft: number;
    id: string;
    bundle: Bundle;
    itemIndex: number;
}

function ItemCheckbox(props: ItemCheckboxProps) {
    let checked = props.itemsUsed.includes(props.item.id);

    function changeHandler(evt: React.ChangeEvent<HTMLInputElement>) {
        if (evt.target.checked) {
            props.setItemsUsed((prev: string[]) => [...prev, props.item.id]);
        } else {
            props.setItemsUsed((prev: string[]) => prev.filter(itemId => itemId !== props.item.id));
        }
    }

    return (
        <label className="item-checkbox" htmlFor={props.id}><ItemImg item={props.item} /> <input checked={checked} disabled={props.itemsLeft === 0 && !checked ? true : false} onChange={changeHandler} type="checkbox" name={props.id} id={props.id}></input> {props.item.label}</label>
    )
}

export default ItemCheckbox;