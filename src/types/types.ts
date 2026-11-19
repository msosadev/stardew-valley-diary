export type Season = 'spring' | 'summer' | 'fall' | 'winter' | 'All Seasons';

export type BundleItem = {
    id: string;
    label: string;
    img: string;
    seasons: Season[];
}

export type Bundle = {
    id: string;
    needed: number;
    items: BundleItem[];
}