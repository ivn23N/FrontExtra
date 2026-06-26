import "./styles.css";

const Paginador = ({ next, prev, page, setPage, totalPages }: {
    next: boolean,
    prev: boolean,
    page: number,
    setPage: (page: number) => void,
    totalPages: number
}) => {
    const actualpage = [page -1, page -2, page, page +1, page +2];
    const first1 = [1];
    const sum10 = [page +10];
    const res10 = [page -10];
    const last3 = [totalPages - 1, totalPages];
    const pages = [...new Set([...first1, ...res10, ...actualpage, ...sum10, ...last3])]
        .filter(p => p >= 1 && p <= totalPages)
        .sort((a, b) => a - b);

    return (
        <div className="PaginadorContainer">

            {pages.map(p => ( <div key={p}
                    className={`arrowContainer ${p === page ? "arrowContainer--active" : ""}`}
                    onClick={() => setPage(p)}>
                    <p>{p}</p>
                </div>
            ))}
        </div>
    );
};

export default Paginador;