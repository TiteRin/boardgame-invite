import PieceSvg, {type PieceProps} from "#/components/pieces/PieceSvg.tsx";

const Tuile = ({tone = 'amber', ...props}: PieceProps) => (
    <PieceSvg tone={tone} {...props}>
        <path
            d="M28.5 7a7 7 0 0 1 7 0l16 9.2a7 7 0 0 1 3.5 6.1v19.4a7 7 0 0 1-3.5 6.1L35.5 57a7 7 0 0 1-7 0l-16-9.2A7 7 0 0 1 9 41.7V22.3a7 7 0 0 1 3.5-6.1z"></path>
        <path className="stroke-(--piece-mark) stroke-3" strokeLinejoin="round" d="M32 19l11.5 6.5v13L32 45l-11.5-6.5v-13z"></path>
    </PieceSvg>
);

export default Tuile;