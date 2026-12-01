export type Season = 'spring' | 'summer' | 'fall' | 'winter';
export type ItemSeason = Season | 'All Seasons';

export type BundleItem = {
    id: string;
    label: string;
    img: string;
    seasons: ItemSeason[];
}

export type Bundle = {
    name: string;
    id: string;
    needed: number;
    items: BundleItem[];
}