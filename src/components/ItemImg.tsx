import { BundleItem } from "../types/types";

type ItemImgProps = {
    item: BundleItem
}

function ItemImg({ item }: ItemImgProps) {
    return (
        <img src={item.img} alt={`${item.label}`}></img>
    )
}

export default ItemImg;