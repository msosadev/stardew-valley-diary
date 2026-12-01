import { useEffect, useState } from 'react';
import './App.css';
import bundles from './bundles'
import filterValues from './filterValues'
import FilterRadio from './components/FilterRadio';
import Bundle from './components/Bundle';
import type { Season } from './types/types';

type SelectedGlobalItems = Record<string, string[]>;

const localStorageItemsKey = "stardewLoggerSaveState";

function getStartupGlobalItems(): SelectedGlobalItems {
  const savedItems = localStorage.getItem(localStorageItemsKey);
  if (savedItems === null) return {};

  const parsedItems: unknown = JSON.parse(savedItems);
  if (typeof parsedItems !== 'object' || parsedItems === null || Array.isArray(parsedItems)) {
    throw new Error('Saved bundle progress must be an object.');
  }

  const startupItems: SelectedGlobalItems = {};
  for (const [bundleId, itemIds] of Object.entries(parsedItems)) {
    if (!Array.isArray(itemIds) || !itemIds.every(itemId => typeof itemId === 'string')) {
      throw new Error(`Saved progress for bundle "${bundleId}" must be an array of item IDs.`);
    }
    startupItems[bundleId] = itemIds;
  }

  return startupItems;
}

function App() {
  const [selectedFilter, setSelectedFilter] = useState<Season | "">("");
  const [startupGlobalItems] = useState(getStartupGlobalItems);
  const [selectedGlobalItems, setSelectedGlobalItems] = useState<SelectedGlobalItems>(startupGlobalItems);

  useEffect(() => {
    localStorage.setItem(localStorageItemsKey, JSON.stringify(selectedGlobalItems));
  }, [selectedGlobalItems])

  return (
    <div className="App">
      <h1>Stardew Valley Item Logger</h1>
      <div className="filters-wrapper">
        {filterValues.map((filter) => <FilterRadio key={`filter-${filter.id}`} selectedFilter={selectedFilter} filter={filter} setSelectedFilter={setSelectedFilter} />)}
      </div>
      <h2>{selectedFilter === "" ? "All Seasons" : selectedFilter}</h2>
      <div className="bundles-wrapper">
        {(Object.keys(bundles) as Array<keyof typeof bundles>).map(bundleKey => (
          <Bundle startupGlobalItems={startupGlobalItems} key={bundles[bundleKey].id} bundleKey={bundleKey} selectedFilter={selectedFilter} setSelectedGlobalItems={setSelectedGlobalItems} />
        ))}
      </div>
    </div>
  );
}

export default App;
