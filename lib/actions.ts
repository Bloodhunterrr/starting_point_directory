"use server";

import { auth } from "@/auth";
import { parseServerAction } from "@/lib/utils";
import slugify from "slugify";
import {writeClient} from "@/sanity/lib/write-client";

export const createPitch = async (state: any, form: FormData, pitch: string) => {
    const session = await auth();

    if (!session) return parseServerAction({ error: "Not signed in", status: "ERROR" });

    const { title, description, category, link } = Object.fromEntries(Array.from(form).filter(([key]) => key != "pitch"),);

    const slug = slugify(title as string, {lower: true, strict: true});

    try {
        const startup = {
            title,
            description,
            category,
            image: link,
            slug: {
                _type: slug,
                current: slug,
            },
            author: {
                _type: "reference",
                _ref: session?.id,
            },
            pitch,
        }

        const res = await writeClient.create({ _type: "startup", ...startup });

        return parseServerAction({ ...res, error: "", status: "SUCCESS" });
    } catch (err) {
        console.log(err);
        return parseServerAction({ error: JSON.stringify(err), status: "ERROR" });
    }
}