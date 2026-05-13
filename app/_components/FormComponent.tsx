"use client";

import { formServerAction } from "@/app/actions";
import { useActionState, useEffect, useRef, useState } from "react";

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

    const attachmentsRef = useRef<HTMLInputElement>(null);
    const descriptionRef = useRef<HTMLTextAreaElement>(null);

    const [fileNames, setFileNames] = useState<string[]>([]);

    useEffect(() => {
        if (state.payload) {
            const attachments = state.payload?.getAll("attachments") ?? "";
            if (attachments && attachmentsRef.current) {
                const dataTransfer: DataTransfer = new DataTransfer();

                const fileNames = (JSON.parse(state.payload?.get("fileNames") as string ?? "[]"));

                for (let i = 0; i < attachments.length; i++) {
                    const blob = attachments[i];

                    if (blob instanceof Blob) {
                        const fileName = fileNames[i];
                        const file = new File([blob], fileName, { type: blob.type });
                        dataTransfer.items.add(file);
                    }
                }

                attachmentsRef.current.files = dataTransfer.files;
            }

            const description = state.payload?.get("description") as string ?? "";
            if (description && descriptionRef.current) {
                descriptionRef.current.value = description;
            }
        }
    }, [state]);

    const checkFiles = () => {
        if (attachmentsRef.current) {
            if (attachmentsRef.current.files) {
                const files = attachmentsRef.current.files;
                let fileNames: string[] = [];
                for (const tmp of files) {
                    let file = (tmp as any).name;
                    fileNames.push(file);
                }
                setFileNames(fileNames);
            }
        }
    };

    useEffect(() => {
        checkFiles();
    }, [attachmentsRef.current]);

    return (
        <div>
            <form action={formAction} style={{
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
                          ref={descriptionRef}
                          required>
                </textarea>
                <span style={{ display: "block" }}>
                    <label htmlFor={"attachments"} style={{
                        border: "1px solid",
                        padding: "2px"
                    }}>
                        Attach file(s)
                    </label>
                    <input id={"attachments"}
                           name={"attachments"}
                           type="file"
                           multiple
                           hidden
                           ref={attachmentsRef}
                           onChange={() => checkFiles()}
                           accept={"image/png"} />
                    {fileNames.length > 0 &&
                        <span style={{ display: "flex", marginTop: "8px", flexDirection: "column" }}>
                            <span>
                                Files to upload:
                            </span>
                            <ul data-cy={"file-names"}>
                                {fileNames.map(fileName => {
                                    return (
                                        <li key={fileName}>
                                            {fileName}
                                        </li>
                                    );
                                })}
                            </ul>
                        </span>
                    }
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
                FormData: <br />
                {JSON.stringify(Object.fromEntries(state.payload ?? new FormData()))}
            </pre>
        </div>
    );
}
