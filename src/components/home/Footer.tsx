type FooterProps = {
    links: { label: string; href: string }[];
};

const Footer = ({links}: FooterProps) => (
    <footer className="rounded-t-lid bg-petrol px-5 py-8 text-cream">
        <ul className="mx-auto flex max-w-5xl flex-wrap gap-x-7 gap-y-1">
            {links.map(({label, href}) => (
                <li key={href}>
                    <a
                        href={href}
                        className="inline-flex min-h-11 items-center font-medium underline decoration-1 underline-offset-4 hover:decoration-3 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-current"
                    >
                        {label}
                    </a>
                </li>
            ))}
        </ul>
    </footer>
);

export default Footer;
