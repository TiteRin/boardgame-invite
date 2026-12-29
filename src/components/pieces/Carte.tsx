import PieceSvg, {type PieceProps} from "#/components/pieces/PieceSvg.tsx";

const Carte = ({tone = 'orange', ...props}: PieceProps) => (
    <PieceSvg tone={tone} {...props}>
        <rect x="12" y="5" width="40" height="54" rx="8"></rect>
        <path className="fill-(--piece-mark)" d="M32 19l9 13-9 13-9-13z"></path>
    </PieceSvg>
);

export default Carte;