import api from "@/api/api";
import { CharacterT } from "@/app/types/RicardoYMortirio";
import Link from "next/link";
import "./styles.css";

const CharacterDetailPage = async ({ params }: { params: Promise<{ id: string }> }) => {
    const { id } = await params;

    try {
        const response = await api.get(`/character/${id}`);
        const character: CharacterT = response.data;

        return (
            <div className="DetailContainer">
                <Link href="/" className="BackLink">
                    Volver
                </Link>
                <div className="DetailCard">
                    <img src={character.image} alt={character.name} className="DetailImage" />
                    <div className="DetailContainer">
                        <h2>{character.name}</h2>
                            <p><strong>ID: </strong> {character.id}</p>
                            <p><strong>Estado: </strong> {character.status}</p>
                            <p><strong>Género: </strong> {character.gender}</p>
                            <p><strong>Especie: </strong> {character.species}</p>
                            <p><strong>Origen: </strong> {character.origin.name}</p>
                            <p><strong>Localización: </strong> {character.location.name}</p>
                    </div>
                </div>
            </div>
        );
    } catch {
        return (
            <div className="DetailContainer">
                <Link href="/" className="BackLink">
                    Volver
                </Link>
                <h2 className="NoResultsText">Personaje no encontrado</h2>
            </div>
        );
    }
};

export default CharacterDetailPage;
