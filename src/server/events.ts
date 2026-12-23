import {createServerFn} from "@tanstack/react-start";
import {db} from "#/db/index.server";
import {events} from "#/db/schema";
import {generateEventIds, createEventSchema} from "#/lib/event-input";

export const createEvent = createServerFn({method: 'POST'})
    .validator(createEventSchema)
    .handler(async ({data}) => {
       const { id, adminToken } = generateEventIds();
       await db.insert(events).values({ id, adminToken, title: data.title });
       return { id, adminToken };
    });