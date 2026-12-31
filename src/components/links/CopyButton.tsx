import {useEffect, useState} from "react";
import Button from "#/components/form/Button.tsx";
import Icon from "#/components/icons/Icon.tsx";

type CopyButtonProps = {
    value: string;
    /** Ce qu'on copie, lu par les lecteurs d'écran : « lien admin ». */
    label: string;
};

type Status = "idle" | "copied" | "failed";

const texts: Record<Status, string> = {
    idle: "Copier",
    copied: "Copié",
    failed: "Échec",
};

const CopyButton = ({value, label}: CopyButtonProps) => {
    const [status, setStatus] = useState<Status>("idle");

    useEffect(() => {
        if (status === "idle") return;
        const timer = setTimeout(() => setStatus("idle"), 2000);
        return () => clearTimeout(timer);
    }, [status]);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(value);
            setStatus("copied");
        } catch {
            setStatus("failed");
        }
    };

    return (
        <>
            <Button variant="cream" size="sm" onClick={handleCopy}>
                <Icon name={status === "copied" ? "check" : "copy"}/>
                <span>{texts[status]}<span className="sr-only"> : {label}</span></span>
            </Button>
            <span role="status" className="sr-only">
                {status === "copied" && "Lien copié"}
                {status === "failed" && "La copie a échoué, sélectionne le lien pour le copier"}
            </span>
        </>
    );
};

export default CopyButton;
