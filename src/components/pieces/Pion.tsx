import PieceSvg, {type PieceProps} from "#/components/pieces/PieceSvg.tsx";

const Pion = ({tone = 'petrol', ...props}: PieceProps) => (
    <PieceSvg tone={tone} {...props}>
        <path
            d="M32 5a12 12 0 0 1 8.5 20.4H42a4 4 0 0 1 0 8h-1.3c1 7 4.3 11.6 8.8 15.4A6.5 6.5 0 0 1 52 54v1a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4v-1a6.5 6.5 0 0 1 2.5-5.2c4.500-3.800 7.800-8.400 8.800-15.400H22a4 4 0 0 1 0-8h1.500A12 12 0 0 1 32 5z"></path>
    </PieceSvg>
);

export default Pion;