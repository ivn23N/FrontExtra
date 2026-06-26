import "./styles.css";

const GENDER_CYCLE = ["", "Female", "Male", "Genderless", "unknown"] as const;
type GenderValue = (typeof GENDER_CYCLE)[number];

const GenderFilter = ({ gender, onChange }: { gender: string; onChange: (g: string) => void }) => {
    const handleClick = () => {
        const currentIndex = GENDER_CYCLE.indexOf(gender as GenderValue);
        const nextIndex = (currentIndex + 1) % GENDER_CYCLE.length;
        onChange(GENDER_CYCLE[nextIndex]);
    };

    return (
        <button
            className={`FilterButton ${gender ? "FilterButton--active" : ""}`}
            onClick={handleClick}>
            Género: {gender || "Todos"}
        </button>
    );
};

export default GenderFilter;
