import type {Event, EventLink, Game, GameLink} from "#/db/schema.ts";

export type ToolCategory = EventLink["category"];

export type ToolLink = Pick<EventLink, "category" | "url">;

export type EveningGame = Pick<Game, "id" | "title" | "minPlayers" | "maxPlayers" | "duration" | "description"> & {
    links: Pick<GameLink, "id" | "url" | "label" | "category">[];
};

/** Ce que les pages affichent d'une soirée. Ne contient jamais `adminToken`. */
export type Evening = Pick<Event, "title" | "hostName" | "date" | "place"> & {
    tools: ToolLink[];
    games: EveningGame[];
};
