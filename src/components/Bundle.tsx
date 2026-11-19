import { useEffect, useState } from 'react';
import type { Dispatch, SetStateAction } from 'react';
import bundles from '../bundles';
import BundleSlot from './BundleSlot';
import ItemCheckbox from './ItemCheckbox';

type BundleProps = {
    startupGlobalItems: Record<string, string[]>;
    bundleIndex: number;
    bundleKey: keyof typeof bundles;
    selectedFilter: string;
    setSelectedGlobalItems: Dispatch<SetStateAction<Record<string, string[]>>>;
};

function Bundle({ startupGlobalItems, bundleKey, selectedFilter, setSelectedGlobalItems }: BundleProps) {
    const bundle = bundles[bundleKey];
    const filteredItems = bundle.items.filter(item => item.seasons.some(season => season === selectedFilter));
    let outputItems = selectedFilter === "" ? bundle.items : filteredItems;
    const [itemsUsed, setItemsUsed] = useState(startupGlobalItems[bundle.id] ?? []);
    const itemsLeft = bundle.needed - itemsUsed.length;
    const itemIds = bundle.items.map(item => item.id);

    useEffect(() => {
        setSelectedGlobalItems((prev) => {
            const newState = { ...prev }
            if (!newState[bundle.id]) newState[bundle.id] = [];
            newState[bundle.id] = itemsUsed;
            return newState;
        });
    }, [itemsUsed])

    if (outputItems.length > 0 || selectedFilter === "") {
        return (
            <div className="bundle">
                <h3>{bundleKey}</h3>
                <p>Left: {itemsLeft}</p>
                <div className='bundle-content'>
                    <div className='slots-wrapper'>
                        {itemsUsed.filter(itemId => itemIds.includes(itemId)).map((itemId) => {
                            const item = bundle.items.find(bundleItem => bundleItem.id === itemId);
                            return item ? <BundleSlot key={`item-slot-${item.id}`} item={item} /> : null;
                        })}
                        {Array.from({ length: itemsLeft }).map((_, index) => {
                            return <BundleSlot key={`empty-slot-${index}-${bundle.id}`} />
                        })}
                    </div>
                    <div className="item-container">
                        {outputItems
                            .map((item, index) => {
                                return (
                                    <ItemCheckbox key={item.id} bundle={bundle} itemIndex={index} id={`checkbox-${item.id}`} item={item} itemsLeft={itemsLeft} itemsUsed={itemsUsed} setItemsUsed={setItemsUsed} />
                                )
                            })}
                    </div>
                </div>
            </div>
        )
    }
}

export default Bundle