"use client";
import "./styles.css";
import { useEffect, useState } from "react";
import { ResultCharactersT } from "./types/RicardoYMortirio";
import api from "@/api/api";
import CharacterComp from "./components/CharacterComp";
import StatusFilter from "./components/StatusFilter/Filter";
import GenderFilter from "./components/GenderFilter";
import NameFilter from "./components/NameFilter";
import Paginador from "./components/Paginador";

const MainPage = () => {
    const [resultCharacters, setResultCharacters] = useState<ResultCharactersT | null>(null);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [status, setStatus] = useState("");
    const [gender, setGender] = useState("");
    const [name, setName] = useState("");

    useEffect(() => {
        setLoading(true);
        const params: Record<string, string | number> = { page };
        if (status) params.status = status;
        if (gender) params.gender = gender;
        if (name) params.name = name;

        api.get("/character", { params })
            .then((res) => {
                setResultCharacters(res.data);
            })
            .catch(() => {
                setResultCharacters(null);
            })
            .finally(() => {
                setLoading(false);
            });
    }, [page, status, gender, name]);

    const handleStatusChange = (newStatus: string) => {
        setStatus(newStatus);
        setPage(1);
    };

    const handleGenderChange = (newGender: string) => {
        setGender(newGender);
        setPage(1);
    };

    const handleSearch = (newName: string) => {
        setName(newName);
        setPage(1);
    };

    return (
        <div className="MainPageContainer">
            <div className="FiltersContainer">
                <StatusFilter status={status} onChange={handleStatusChange} />
                <GenderFilter gender={gender} onChange={handleGenderChange} />
                <NameFilter onSearch={handleSearch} />
            </div>
            {loading ?(
                <h2 className="LoadingText">Cargando...</h2>
            ) : !resultCharacters || resultCharacters.results.length === 0 ? (
                <h2 className="NoResultsText">No se encontró Resultados</h2>
            ) : (
                <div className="CharactersList">
                    {resultCharacters.results.map((c) => (
                        <CharacterComp key={c.id} personaje={c} />
                    ))}
                </div>
            )}
            {!loading && resultCharacters && (
                <Paginador
                    next={!!resultCharacters.info.next}
                    prev={!!resultCharacters.info.prev}
                    page={page}
                    setPage={setPage}
                    totalPages={resultCharacters.info.pages}/>
            )}
        </div>
    );
};

export default MainPage;
