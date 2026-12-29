import PieceSvg, {type PieceProps} from "#/components/pieces/PieceSvg.tsx";

const Jeton = ({tone = 'plum', ...props}: PieceProps) => (
    <PieceSvg tone={tone} {...props}>
        <circle cx="32" cy="32" r="25"></circle>
        <circle className="stroke-(--piece-mark) stroke-3" cx="32" cy="32" r="16" strokeDasharray="9 7.755"></circle>
    </PieceSvg>
);

export default Jeton;