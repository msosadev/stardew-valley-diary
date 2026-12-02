import { BundleItem } from "../types/types";
import ItemImg from "./ItemImg";

type BundleSlotProps = {
    item?: BundleItem;
}

function BundleSlot({ item }: BundleSlotProps) {
    return (
        <div className='bundle-slot'>{item !== undefined ? <ItemImg item={item} isStarred={item.isStarred} /> : ""}</div>
    );
}

export default BundleSlot;