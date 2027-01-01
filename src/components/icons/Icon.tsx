import {clsx} from "clsx";

const paths = {
    clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 7.5V12l3 2",
    people: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M2.5 20a6.5 6.5 0 0 1 13 0M16 4.3a3.5 3.5 0 0 1 0 6.4M18 14.2a6.5 6.5 0 0 1 3.5 5.8",
    file: "M14 3H6v18h12V7zM14 3v4h4M9 12h6M9 16h6",
    play: "M7 4.5v15l12-7.5z",
    link: "M10 14a4.5 4.5 0 0 0 6.5 0l3-3a4.6 4.6 0 0 0-6.5-6.5l-1 1M14 10a4.5 4.5 0 0 0-6.5 0l-3 3a4.6 4.6 0 0 0 6.5 6.5l1-1",
    plus: "M12 5v14M5 12h14",
    trash: "M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5",
    external: "M14 4h6v6M20 4l-9 9M18 14v6H4V6h6",
    arrow: "M5 12h14M13 6l6 6-6 6",
    copy: "M9 9h11v11H9zM5 15H4V4h11v1",
    check: "M5 12.5l4.5 4.5L19 7",
    key: "M8 11a4 4 0 1 0 0 8 4 4 0 0 0 0-8M11 12.2L20 4M16.5 7.2l2.8 3",
    send: "M21 3L10 14M21 3l-7 18-4-7-7-4z",
};

export type IconName = keyof typeof paths;

type IconProps = {
    name: IconName;
    className?: string;
};

const Icon = ({name, className}: IconProps) => (
    <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={clsx("size-5 shrink-0 fill-none stroke-current stroke-2", className)}
    >
        <path strokeLinecap="round" strokeLinejoin="round" d={paths[name]}/>
    </svg>
);

export default Icon;
