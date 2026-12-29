import PieceSvg, {type PieceProps} from "#/components/pieces/PieceSvg.tsx";

const Carte = ({tone = 'orange', size}: PieceProps) => (
    <PieceSvg tone={tone} size={size}>
        <rect x="12" y="5" width="40" height="54" rx="8"></rect>
        <path className="fill-(--tone-on)" d="M32 19l9 13-9 13-9-13z"></path>
    </PieceSvg>
);

export default Carte;