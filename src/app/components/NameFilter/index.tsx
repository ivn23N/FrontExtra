import { useState, KeyboardEvent } from "react";
import "./styles.css";

const NameFilter = ({ onSearch }: { onSearch: (name: string) => void }) => {
    const [inputValue, setInputValue] = useState("");

    const handleSearch = () => {
        onSearch(inputValue);
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            handleSearch();
        }
    };

    return (
        <div className="NameFilterContainer">
            <input
                className="NameFilterInput"
                type="text"
                placeholder="Introduzca el nombre"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}/>
            <button className="NameFilterButton" onClick={handleSearch}>
                Buscar
            </button>
        </div>
    );
};

export default NameFilter;
