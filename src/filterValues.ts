import { Season } from "./types/types";

export type FilterValue = {
    label: string;
    img: string;
    id: Season;
}

const filterValues: FilterValue[] = [
    {
        "label": "Spring",
        "img": "https://stardewvalleywiki.com/mediawiki/images/thumb/9/9c/Spring.png/24px-Spring.png",
        "id": "spring"
    },
    {
        "label": "Summer",
        "img": "https://stardewvalleywiki.com/mediawiki/images/thumb/8/85/Summer.png/24px-Summer.png",
        "id": "summer"
    },
    {
        "label": "Fall",
        "img": "https://stardewvalleywiki.com/mediawiki/images/thumb/5/5d/Fall.png/24px-Fall.png",
        "id": "fall"
    },
    {
        "label": "Winter",
        "img": "https://stardewvalleywiki.com/mediawiki/images/thumb/a/a7/Winter.png/24px-Winter.png",
        "id": "winter"
    }
]

export default filterValues;