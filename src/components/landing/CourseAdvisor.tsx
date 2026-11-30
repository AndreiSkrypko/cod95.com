import { useState } from "react";
import { useLocale } from "@/i18n/locale";
import { PAGES, type PagesCopy } from "@/i18n/pages-copy";
import { BookButton } from "./BookingDialog";

type Transport = "cargo" | "passenger" | "unsure";
type Issued = "before" | "after" | "notyet" | "unsure";
type Qualification = "valid" | "expired" | "never" | "other-group" | "unsure";

function advice(
  transport: Transport,
  issued: Issued,
  qualification: Qualification,
  copy: PagesCopy["advisor"],
) {
  if (transport === "unsure" || issued === "unsure" || qualification === "unsure") {
    return {
      service: "consultations",
      title: copy.consultTitle,
      text: copy.consultText,
      cta: copy.consultCta,
    };
  }
  if (qualification === "valid") {
    return {
      service: undefined,
      title: copy.validTitle,
      text: copy.validText,
      cta: copy.validCta,
    };
  }
  if (qualification === "other-group") {
    return {
      service: "consultations",
      title: copy.additionalTitle,
      text: copy.additionalText,
      cta: copy.additionalCta,
    };
  }
  // Истёкшая квалификация продлевается периодическим (коротким) курсом независимо от даты категории.
  if (qualification === "expired") {
    return {
      service: "short-course",
      title: copy.shortTitle,
      text: copy.shortText,
      cta: copy.shortCta,
    };
  }
  if (issued === "before") {
    return {
      service: "short-course",
      title: copy.shortTitle,
      text: copy.shortText,
      cta: copy.shortCta,
    };
  }
  return {
    service: "long-course",
    title: copy.longTitle,
    text: copy.longText,
    cta: copy.longCta,
  };
}

export function CourseAdvisor() {
  const { locale } = useLocale();
  const copy = PAGES[locale].advisor;
  const [transport, setTransport] = useState<Transport>("cargo");
  const [issued, setIssued] = useState<Issued>("before");
  const [qualification, setQualification] = useState<Qualification>("never");
  const result = advice(transport, issued, qualification, copy);

  const isCargo = transport !== "passenger";
  const dateOptions = [
    { value: "before" as const, label: isCargo ? copy.dateBeforeCargo : copy.dateBeforePassenger },
    { value: "after" as const, label: isCargo ? copy.dateAfterCargo : copy.dateAfterPassenger },
    { value: "notyet" as const, label: copy.dateNotYet },
    { value: "unsure" as const, label: copy.dateUnsure },
  ];
  const transportOptions = [
    { value: "cargo" as const, label: copy.typeCargo },
    { value: "passenger" as const, label: copy.typePassenger },
    { value: "unsure" as const, label: copy.typeUnsure },
  ];
  const qualOptions = [
    { value: "valid" as const, label: copy.qualValid },
    { value: "expired" as const, label: copy.qualExpired },
    { value: "never" as const, label: copy.qualNever },
    { value: "other-group" as const, label: copy.qualOtherGroup },
    { value: "unsure" as const, label: copy.qualUnsure },
  ];

  return (
    <section className="section-y border-t border-border bg-background">
      <div
        id="kurs"
        className="container-page grid items-start gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]"
      >
        <div className="rounded-md border border-border bg-card p-6 shadow-card md:p-8">
          <h2 className="font-display text-3xl font-extrabold text-foreground md:text-4xl">
            {copy.title}
          </h2>
          <p className="mt-3 text-muted-foreground">{copy.lead}</p>

          <fieldset className="mt-8">
            <legend className="font-display font-bold text-foreground">
              {copy.typeLegend}
            </legend>
            <div className="mt-3 grid gap-2">
              {transportOptions.map((option) => (
                <label
                  key={option.value}
                  className="flex cursor-pointer items-center gap-3 rounded-md border border-border px-4 py-3 has-[:checked]:border-primary has-[:checked]:bg-primary/10"
                >
                  <input
                    type="radio"
                    name="transport"
                    value={option.value}
                    checked={transport === option.value}
                    onChange={() => setTransport(option.value)}
                    className="size-4 accent-primary"
                  />
                  <span className="text-foreground">{option.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="mt-6">
            <legend className="font-display font-bold text-foreground">{copy.dateLegend}</legend>
            <div className="mt-3 grid gap-2">
              {dateOptions.map((option) => (
                <label
                  key={option.value}
                  className="flex cursor-pointer items-center gap-3 rounded-md border border-border px-4 py-3 has-[:checked]:border-primary has-[:checked]:bg-primary/10"
                >
                  <input
                    type="radio"
                    name="issued"
                    value={option.value}
                    checked={issued === option.value}
                    onChange={() => setIssued(option.value)}
                    className="size-4 accent-primary"
                  />
                  <span className="text-foreground">{option.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="mt-6">
            <legend className="font-display font-bold text-foreground">{copy.qualLegend}</legend>
            <div className="mt-3 grid gap-2">
              {qualOptions.map((option) => (
                <label
                  key={option.value}
                  className="flex cursor-pointer items-center gap-3 rounded-md border border-border px-4 py-3 has-[:checked]:border-primary has-[:checked]:bg-primary/10"
                >
                  <input
                    type="radio"
                    name="qualification"
                    value={option.value}
                    checked={qualification === option.value}
                    onChange={() => setQualification(option.value)}
                    className="size-4 accent-primary"
                  />
                  <span className="text-foreground">{option.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <aside className="rounded-md border border-border bg-card p-6 shadow-card md:p-8 lg:sticky lg:top-28">
          <p className="font-display text-sm font-bold uppercase tracking-[0.16em] text-primary">
            {copy.result}
          </p>
          <h3 className="mt-3 font-display text-2xl font-extrabold text-foreground">
            {result.title}
          </h3>
          <p className="mt-3 text-muted-foreground">{result.text}</p>
          <p className="mt-4 text-sm text-muted-foreground">{copy.disclaimer}</p>
          <BookButton
            {...(result.service ? { service: result.service } : {})}
            variant="hero"
            size="lg"
            className="mt-6"
          >
            {result.cta}
          </BookButton>
        </aside>
      </div>
    </section>
  );
}
