import type {ComponentProps, ReactNode} from "react";
import Die from "#/components/Die.tsx";
import Button from "#/components/form/Button.tsx";
import Field from "#/components/form/Field.tsx";
import EveningList from "#/components/home/EveningList.tsx";
import Footer from "#/components/home/Footer.tsx";
import Steps from "#/components/home/Steps.tsx";
import Lid from "#/components/Lid.tsx";

type HomePageProps = {
    onSubmit: ComponentProps<"form">["onSubmit"];
    error?: string;
    pending?: boolean;
    /** Des `EveningRow`. Absent à la première visite. */
    evenings?: ReactNode;
    footerLinks?: ComponentProps<typeof Footer>["links"];
};

const HomePage = ({onSubmit, error, pending = false, evenings, footerLinks = []}: HomePageProps) => (
    <>
        <Lid
            title={"On joue\u00a0?"}
            intro="Prépare ta soirée jeux de société et envoie une seule page à tes invités."
            tone="amber"
            wordmark
        />
        <main className="mx-auto flex max-w-5xl flex-col gap-14 px-5 pt-16 pb-16">
            <div className="flex max-w-xl flex-col gap-14">
                <form onSubmit={onSubmit} className="flex flex-col gap-4">
                    <Field
                        label="Nom de la soirée"
                        name="title"
                        placeholder="La revanche du samedi"
                        required
                        maxLength={100}
                        error={error}
                    />
                    <Button type="submit" className="w-full" disabled={pending}>Préparer ma soirée</Button>
                    {pending && <div className="flex justify-center pt-4"><Die label="Création en cours"/></div>}
                </form>
                {evenings && <EveningList>{evenings}</EveningList>}
            </div>
            <Steps/>
        </main>
        {footerLinks.length > 0 && <Footer links={footerLinks}/>}
    </>
);

export default HomePage;
