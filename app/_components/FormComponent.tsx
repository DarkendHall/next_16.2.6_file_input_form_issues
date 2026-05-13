"use client";

import { formServerAction } from "@/app/actions";
import { startTransition, useActionState } from "react";

export type FormState = {
    status: number,
    error: string,
    data?: any,
    payload?: FormData,
}

export const initialState: FormState = {
    status: -1,
    error: "[]"
};

export default function FormComponent() {
    const [state, formAction, isPending] = useActionState((state: FormState, form: FormData) => {
        console.log("formData action wrapper", Object.fromEntries(form.entries()));

        return formServerAction(state, form);
    }, initialState);

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        startTransition(() => formAction(formData));
    };

    return (
        <div>
            <form onSubmit={handleSubmit}
                  style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "8px",
                      maxWidth: "300px",
                      border: "1px solid",
                      padding: "16px",
                      height: "fit-content"
                  }}>
                <h1>Form</h1>
                <textarea name={"description"}
                          id={"description"}
                          required>
                </textarea>
                <span style={{ display: "block" }}>
                    <input id={"attachments"}
                           name={"attachments"}
                           type="file" />
                </span>
                <button type={"submit"} onClick={e => {
                    const formData = new FormData(e.currentTarget.form ?? undefined);
                    console.log("formData onClick", Object.fromEntries(formData.entries()));
                }}>
                    Submit
                </button>
            </form>
            <pre>
                State: <br />
                {JSON.stringify(state)}
            </pre>
            <pre>
                isPending: <br />
                {JSON.stringify(isPending)}
            </pre>
            <pre>
                FormData returned from action: <br />
                {state.payload ?
                    JSON.stringify(Object.fromEntries(state.payload))
                    :
                    "Nothing"
                }
            </pre>
        </div>
    );
}
