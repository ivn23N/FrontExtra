import "./Filter.css";

const STATUS_CYCLE = ["", "Alive", "Dead", "unknown"] as const;
type StatusValue = (typeof STATUS_CYCLE)[number];

const StatusFilter = ({ status, onChange }: { status: string; onChange: (s: string) => void }) => {
    const handleClick = () => {
        const currentIndex = STATUS_CYCLE.indexOf(status as StatusValue);
        const nextIndex = (currentIndex + 1) % STATUS_CYCLE.length;
        onChange(STATUS_CYCLE[nextIndex]);
    };

    return (
        <button
            className={`FilterButton ${status ? "FilterButton--active" : ""}`}
            onClick={handleClick}>
            Estado: {status || "Todos"}
        </button>
    );
};

export default StatusFilter;
