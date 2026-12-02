import { BundleItem } from "../types/types";

type ItemImgProps = {
    item: BundleItem
}

const STAR_IMG_SRC = "/images/24px-Gold_Quality_Icon.png";

function ItemImg({ item }: ItemImgProps) {
    const isStarred: boolean = item.isStarred ?? false;

    return (
        <div className="item-img-container">
            <div className="item-img-wrapper">
                <img src={item.img} alt={`${item.label}`} />
            </div>
            {isStarred && <div className="item-img-wrapper item-img-star">
                <img src={STAR_IMG_SRC} alt={`${item.label}`} />
            </div>}
        </div>
    )
}

export default ItemImg;