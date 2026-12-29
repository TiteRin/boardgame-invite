import PieceSvg, {type PieceProps} from "#/components/pieces/PieceSvg.tsx";

const De = ({tone = 'crimson', ...props}: PieceProps) => (
    <PieceSvg tone={tone} {...props}>
        <rect x="9" y="9" width="46" height="46" rx="12"></rect>
        <circle className="fill-(--piece-mark)" cx="21" cy="21" r="4.5"></circle>
        <circle className="fill-(--piece-mark)" cx="43" cy="21" r="4.5"></circle>
        <circle className="fill-(--piece-mark)" cx="32" cy="32" r="4.5"></circle>
        <circle className="fill-(--piece-mark)" cx="21" cy="43" r="4.5"></circle>
        <circle className="fill-(--piece-mark)" cx="43" cy="43" r="4.5"></circle>
    </PieceSvg>
);

export default De;