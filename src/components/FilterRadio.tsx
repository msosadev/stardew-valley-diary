import { FilterValue } from "../filterValues";
import { Season } from "../types/types";

type FilterRadioProps = {
    filter: FilterValue;
    selectedFilter: Season | "";
    setSelectedFilter: React.Dispatch<React.SetStateAction<Season|"">>;
};

function FilterRadio({ filter, selectedFilter, setSelectedFilter }: FilterRadioProps) {
    function changeHandler() {
        setSelectedFilter(filter.id);
    }
    function clickHandler(evt: React.MouseEvent<HTMLInputElement>) {
        if (filter.id === selectedFilter) {
            (evt.target as HTMLInputElement).checked = false;
            setSelectedFilter("");
        }
    }
    return (
        <label htmlFor={filter.label}>
            <img src={filter.img} alt={filter.label} />
            <input type="radio" onClick={clickHandler} checked={selectedFilter === filter.id} onChange={changeHandler} name="season-filter" id={filter.label}></input>
            {filter.label}
        </label>
    )
}

export default FilterRadio;