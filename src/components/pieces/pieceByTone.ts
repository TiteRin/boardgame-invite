import type {Tone} from "#/lib/tone.ts";
import type {ComponentType} from "react";
import type {PieceProps} from "#/components/pieces/PieceSvg.tsx";
import Pion from "#/components/pieces/Pion.tsx";
import Carte from "#/components/pieces/Carte.tsx";
import De from "#/components/pieces/De.tsx";
import Tuile from "#/components/pieces/Tuile.tsx";
import Jeton from "#/components/pieces/Jeton.tsx";

const pieceByTone: Record<Tone, ComponentType<PieceProps>> = {
    'petrol': Pion,
    'amber': Carte,
    'crimson': De,
    'orange': Tuile,
    'plum': Jeton,
}

export default pieceByTone;