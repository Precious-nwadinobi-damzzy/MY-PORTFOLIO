import { useState } from "react";
import emailjs from "@emailjs/browser";
import H1Prop from "../LandingPageUI/props/h1Prop";
import { toast } from "@/components/ui/toast";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "@tanstack/react-form";
import * as z from "zod";
import NavRoutes from "../LandingPageUI/props/navRoutes";

const serviceID = import.meta.env.VITE_SERVICE_ID;
const templateID = import.meta.env.VITE_TEMPLATE_ID;
const publicKey = import.meta.env.VITE_PUBLIC_KEY;

const mySchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Name must be at least 3 characters")
    .max(20, "Name must not be more than 20 characters"),
  company: z
    .string()
    .trim()
    .max(30, "Company name must not be more than 30 characters")
    .refine(
      (value) => value === "" || value.length >= 2,
      "Company name must be at least 2 characters",
    ),
  email: z.string().trim().email("Invalid email format"),
  phone: z
    .string()
    .trim()
    .length(11, "Phone number must be 11 digits")
    .regex(/^\d+$/, "Phone number must contain only numbers"),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(1000, "Message must be at most 1000 characters"),
});

function getErrorMessage(error) {
  if (typeof error === "string") return error;
  if (error && typeof error.message === "string") return error.message;
  if (error && Array.isArray(error.issues)) {
    return error.issues.map((issue) => issue.message).filter(Boolean);
  }
  return JSON.stringify[error];
}

export default function Contact() {
  const [isSending, setIsSending] = useState(false);

  const myForm = useForm({
    defaultValues: {
      name: "",
      company: "",
      email: "",
      phone: "",
      message: "",
    },
    validators: {
      onSubmit: mySchema,
      onChange: mySchema,
    },

    onSubmit: async ({ value }) => {
      setIsSending(true);
      try {
        await sendEmail(value);
      } finally {
        setIsSending(false);
      }
    },
  });

  const sendEmail = async (value) => {
    if (!serviceID || !templateID || !publicKey) {
      console.error(
        "EmailJS is not configured. Check VITE_SERVICE_ID, VITE_TEMPLATE_ID, and VITE_PUBLIC_KEY.",
      );
      toast.add({
        title: "Message not sent",
        description:
          "The contact form is not configured right now. Please try again later.",
        type: "error",
      });
      return;
    }

    try {
      await emailjs.send(
        serviceID,
        templateID,
        {
          name: value.name.trim(),
          company: value.company.trim(),
          email: value.email.trim(),
          phone: value.phone.trim(),
          message: value.message.trim(),
        },
        {
          publicKey,
        },
      );

      toast.add({
        title: "Thanks for reaching out!",
        description: `Hello ${value.name}, your message has been received`,
        type: "success",
      });
      myForm.reset();
    } catch (error) {
      console.error("EmailJS send failed:", error?.status, error?.text, error);
      toast.add({
        title: "Message not sent",
        description: error?.text || "Something went wrong. Please try again.",
        type: "error",
      });
    }
  };

  const field = [
    {
      label: "Your Name ",
      labelName: "name",
    },

    {
      label: "Company Name",
      labelName: "company",
    },

    {
      label: "Email Address ",
      labelName: "email",
    },

    {
      label: "Phone Number ",
      labelName: "phone",
    },

    {
      label: "Your Message",
      labelName: "message",
    },
  ];

  return (
    <section
      id="contact"
      className="portfolio-section scroll-mt-10"
    >
      <NavRoutes pass="Contact" />
      <H1Prop pass="Let's make something awesome together!" />

      <form
        className="surface-card mx-auto mt-5 max-w-4xl p-4 sm:p-6"
        onSubmit={(event) => {
          event.preventDefault();
          event.stopPropagation();
          void myForm.handleSubmit();
        }}
      >
        <FieldGroup>
          <Field className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
            {field.map((e, idx) => {
              const lastChild = idx === field.length - 1;
              const uniqueId = `field-${e.labelName}`;
              const isMessage = e.labelName === "message";
              return (
                <myForm.Field key={idx} name={e.labelName}>
                  {(input) => {
                    const hasValidationError =
                      input.state.meta.isTouched &&
                      input.state.meta.errors.length > 0;
                    const hasError =
                      hasValidationError &&
                      (input.state.value.trim() !== "" ||
                        myForm.state.submissionAttempts > 0);

                    return (
                      <div
                        key={idx}
                        className={`min-w-0 space-y-1.5 ${lastChild ? "sm:col-span-2" : ""}`}
                      >
                        <FieldLabel
                          htmlFor={uniqueId}
                          className={`text-sm font-medium ${hasError ? "text-[var(--destructive)]" : "text-[var(--foreground)]"}`}
                        >
                          {idx === 1 ? `${e.label} ` : `${e.label} *`}
                        </FieldLabel>
                        {!isMessage ? (
                          <Input
                            id={uniqueId}
                            name={e.labelName}
                            value={input.state.value}
                            onChange={(ok) =>
                              input.handleChange(ok.target.value)
                            }
                            onBlur={input.handleBlur}
                            aria-invalid={hasError}
                            // autoComplete="off"
                            placeholder={e.label}
                            className={`portfolio-field min-h-11 w-full ${hasError ? "border-[var(--destructive)]" : ""}`}
                          />
                        ) : (
                          <Textarea
                            id={uniqueId}
                            name={e.labelName}
                            value={input.state.value || ""}
                            onChange={(ok) =>
                              input.handleChange(ok.target.value)
                            }
                            onBlur={input.handleBlur}
                            aria-invalid={hasError}
                            placeholder={e.label}
                            rows={4}
                            className={`portfolio-field min-h-32 w-full resize-y ${hasError ? "border-[var(--destructive)]" : ""}`}
                          />
                        )}
                        {hasError && (
                          <span className="block whitespace-pre-line text-xs leading-5 text-[var(--destructive)]" role="alert">
                            {[
                              ...new Set(
                                input.state.meta.errors
                                  .flatMap((error) => {
                                    const message = getErrorMessage(error);
                                    return Array.isArray(message)
                                      ? message
                                      : [message];
                                  })
                                  .filter(Boolean),
                              ),
                            ].join("\n")}
                          </span>
                        )}
                      </div>
                    );
                  }}
                </myForm.Field>
              );
            })}
          </Field>

          <Button
            variant="default"
            className="brand-button mx-auto mt-1 w-full sm:w-fit"
            type="submit"
            disabled={isSending}
          >
            {isSending ? "Sending..." : "Send Message"}
          </Button>
        </FieldGroup>
      </form>
    </section>
  );
}
