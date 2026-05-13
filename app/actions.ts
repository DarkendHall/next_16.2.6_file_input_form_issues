"use server";

import { FormState } from "@/app/_components/FormComponent";

export async function formServerAction(_prevState: any, form: FormData): Promise<FormState> {
    const obj = Object.fromEntries(form.entries());

    console.log("Server side FormData", obj);

    form.set("body", JSON.stringify(obj));

    return { status: 200, payload: form, error: "[]" };
}
