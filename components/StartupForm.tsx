"use client";

import { z } from "zod";
import { toast } from "sonner";
import { Send } from "lucide-react";
import { createPitch } from "@/lib/actions";
import { useRouter } from "next/navigation";
import MDEditor from "@uiw/react-md-editor";
import { formSchema } from "@/lib/validation";
import { Button } from "@/components/ui/button";
// import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import React, { useActionState, useState } from 'react';

export default function StartupForm() {
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [pitch, setPitch] = useState("");
    const router = useRouter();

    const handleFormSubmit = async (prevState: any, formData: FormData) => {
        try {
            const formValues = {
                title:formData.get("title") as string,
                description:formData.get("description") as string,
                category:formData.get("category") as string,
                link:formData.get("link") as string,
                pitch,
            }

            await formSchema.parseAsync(formValues);

            const res = await createPitch(prevState, formData, pitch);

            if(res.status === "SUCCESS") {
                toast.success("Your startup pitch has been created successfully");
                router.push(`/startup/${res._id}`)
            }

            return res;
        } catch (error) {
            if(error instanceof z.ZodError) {
                const fieldError = error.flatten().fieldErrors;
                console.log(fieldError);
                const stringErrors: Record<string, string> = {};
                Object.entries(fieldError).forEach(([key, value]) => {
                    if (value && value.length > 0) {
                        stringErrors[key] = value[0];
                    }
                });

                setErrors(stringErrors);

                toast.error("Please check your inputs and try again");

                return {
                    ...prevState,
                    error: "Validation Error",
                    status: "ERROR",
                }
            }

            toast.error("An unexpected error has occurred");

            return {
                ...prevState,
                error: "An unexpected error has occurred",
                status: "ERROR",
            }
        }
    }

    const [state, formAction, isPending] = useActionState(handleFormSubmit, {
        error: "",
        status: "INITIAL",
    });

    return (
        <form action={formAction} className="startup-form">
            <div className="flex flex-col">
                <label htmlFor="title" className="startup-form_label">Title</label>
                <input id="title" name="title" className="startup-form_input" required placeholder="Startup Title" />
                {errors.title && <p className="startup-form_error">{errors.title}</p>}
            </div>
            <div className="flex flex-col">
                <label htmlFor="description" className="startup-form_label">Description</label>
                <Textarea id="description" name="description" className="startup-form_textarea" required placeholder="Startup Description" />
                {errors.description && <p className="startup-form_error">{errors.description}</p>}
            </div>
            <div className="flex flex-col">
                <label htmlFor="category" className="startup-form_label">Category</label>
                <input id="category" name="category" className="startup-form_input" required placeholder="Startup Category" />
                {errors.category && <p className="startup-form_error">{errors.category}</p>}
            </div>
            <div className="flex flex-col">
                <label htmlFor="link" className="startup-form_label">Image URL</label>
                <input id="link" name="link" className="startup-form_input" required placeholder="Startup Image URL" />
                {errors.link && <p className="startup-form_error">{errors.link}</p>}
            </div>
            <div data-color-mode="dark" className="flex flex-col">
                <label htmlFor="pitch" className="startup-form_label">Pitch</label>
                <MDEditor value={pitch} onChange={(val) => setPitch(val as string)} id="pitch" preview="edit" height={300}
                    style={{borderRadius: 20, overflow: "hidden"}}
                    textareaProps={{
                        placeholder: "Describe your Startup idea",
                    }} previewOptions={{
                        disallowedElements: ["style"],
                    }} />
                {errors.pitch && <p className="startup-form_error">{errors.pitch}</p>}
            </div>
            <Button type="submit" className="startup-form_btn" disabled={isPending}>
                {isPending ? "Submitting..." : "Submit Startup"}
                <Send className="size-6" />
            </Button>
        </form>
    )
}
