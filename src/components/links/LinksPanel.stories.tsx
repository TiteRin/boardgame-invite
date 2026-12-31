import {expect, spyOn} from "storybook/test";
import preview from "../../../.storybook/preview.tsx";
import LinksPanel from "./LinksPanel.tsx";

const meta = preview.meta({
    title: "Design System/Composants/Panneau de liens",
    component: LinksPanel,
    args: {
        adminUrl: "https://onjoue.example/admin/3f2b8c1e-5d4a-4e7b-9c60-1a2b3c4d5e6f",
        publicUrl: "https://onjoue.example/e/a1b2c3d4e5",
    },
});

export const Default = meta.story({name: "Au repos"});

export const Copie = meta.story({
    name: "Lien copié",
    play: async ({args, canvas, userEvent}) => {
        const writeText = spyOn(navigator.clipboard, "writeText").mockResolvedValue();

        await userEvent.click(canvas.getByRole("button", {name: /lien public/}));

        await expect(writeText).toHaveBeenCalledWith(args.publicUrl);
        await expect(await canvas.findByText("Lien copié")).toBeInTheDocument();
    },
});

export const Echec = meta.story({
    name: "Copie refusée",
    play: async ({canvas, userEvent}) => {
        spyOn(navigator.clipboard, "writeText").mockRejectedValue(new Error("refusé"));

        await userEvent.click(canvas.getByRole("button", {name: /lien admin/}));

        await expect(await canvas.findByText(/La copie a échoué/)).toBeInTheDocument();
    },
});
