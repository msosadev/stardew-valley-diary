import { useEffect, useState } from 'react';
import './App.css';
import bundles from './bundles'
import filterValues from './filterValues'
import FilterRadio from './components/FilterRadio';
import Bundle from './components/Bundle';
import { Season } from './types/types';

function App() {
  const [selectedFilter, setSelectedFilter] = useState<Season | "">("");
  const localStorageItemsKey = "stardewLoggerSaveState";
  const startupGlobalItems = JSON.parse(localStorage.getItem(localStorageItemsKey) || "{}");
  const [selectedGlobalItems, setSelectedGlobalItems] = useState(startupGlobalItems);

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
        {(Object.keys(bundles) as Array<keyof typeof bundles>).map((bundleKey, bundleIndex) => {
          return (
            <Bundle startupGlobalItems={startupGlobalItems} key={bundles[bundleKey].id} bundleIndex={bundleIndex} bundleKey={bundleKey} selectedFilter={selectedFilter} setSelectedGlobalItems={setSelectedGlobalItems} />
          )
        })}
      </div>
    </div>
  );
}

export default App;
