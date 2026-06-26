import { CharacterT } from "@/app/types/RicardoYMortirio";
import Link from "next/link";
import "./styles.css";

const CharacterComp = ({ personaje }: { personaje: CharacterT }) => {
    return (
        <Link href={`/character/${personaje.id}`} className="CharacterLink">
            <div className="ContainerChulangano">
                <img src={personaje.image} alt={personaje.name} />
                <div className="InfoContainer">
                    <h1>{personaje.name}</h1>
                    <p>Género: {personaje.gender}</p>
                    <p>Estado: {personaje.status}</p>
                </div>
            </div>
        </Link>
    );
};

export default CharacterComp;
