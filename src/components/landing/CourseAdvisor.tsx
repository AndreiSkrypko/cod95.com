import { useState } from "react";
import { useLocale } from "@/i18n/locale";
import { PAGES, type PagesCopy } from "@/i18n/pages-copy";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

type Transport = "cargo" | "passenger" | "unsure";
type Issued = "before" | "after" | "notyet" | "unsure";
type Qualification = "expired" | "never";

function advice(
  transport: Transport,
  issued: Issued,
  qualification: Qualification,
  copy: PagesCopy["advisor"],
) {
  if (transport === "unsure" || issued === "unsure") {
    return {
      service: "consultations",
      title: copy.consultTitle,
      subtitle: undefined,
      text: copy.consultText,
      cta: copy.consultCta,
    };
  }
  // Нет категории C/D: по смыслу — длинный КОД 95, но нужна параллельная подача на категорию → консультация.
  if (issued === "notyet") {
    return {
      service: "consultations",
      title: copy.notyetTitle,
      subtitle: undefined,
      text: copy.notyetText,
      cta: copy.notyetCta,
    };
  }
  if (qualification === "expired") {
    return {
      service: "short-course",
      title: copy.shortTitle,
      subtitle: copy.shortSubtitle,
      text: copy.shortText,
      cta: copy.shortCta,
    };
  }
  if (issued === "before") {
    return {
      service: "short-course",
      title: copy.shortTitle,
      subtitle: copy.shortSubtitle,
      text: copy.shortText,
      cta: copy.shortCta,
    };
  }
  return {
    service: "long-course",
    title: copy.longTitle,
    subtitle: copy.longSubtitle,
    text: copy.longText,
    cta: copy.longCta,
  };
}

function buildAdvisorWhatsAppText(
  copy: PagesCopy["advisor"],
  transportLabel: string,
  issuedLabel: string,
  qualLabel: string,
  result: ReturnType<typeof advice>,
) {
  const resultLine = result.subtitle ? `${result.title} — ${result.subtitle}` : result.title;
  return [
    "Здравствуйте! Подбор курса КОД 95 на сайте cod95.com.",
    "",
    "Мои ответы:",
    `• ${transportLabel}`,
    `• ${issuedLabel}`,
    `• ${qualLabel}`,
    "",
    `Предварительный результат: ${resultLine}`,
  ].join("\n");
}

function useAdvisor() {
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
    { value: "expired" as const, label: copy.qualExpired },
    { value: "never" as const, label: copy.qualNever },
  ];

  return {
    copy,
    transport,
    setTransport,
    issued,
    setIssued,
    qualification,
    setQualification,
    result,
    transportOptions,
    dateOptions,
    qualOptions,
  };
}

function AdvisorRadioGroup<T extends string>({
  name,
  legend,
  options,
  value,
  onChange,
  className,
}: {
  name: string;
  legend: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}) {
  return (
    <fieldset className={className ?? "min-w-0"}>
      <legend className="font-display text-sm font-bold leading-snug text-foreground md:text-base">
        {legend}
      </legend>
      <div className="mt-2 grid gap-1.5 md:mt-3 md:gap-2">
        {options.map((option) => (
          <label
            key={option.value}
            className="flex cursor-pointer items-start gap-2.5 rounded-md border border-border px-3 py-2 text-sm leading-snug transition-colors hover:border-primary/40 has-[:checked]:border-primary has-[:checked]:bg-primary/10 md:items-center md:px-4 md:py-2.5 md:text-base"
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              className="mt-0.5 size-3.5 shrink-0 accent-primary md:mt-0 md:size-4"
            />
            <span className="text-foreground/90">{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function AdvisorCtaButton({
  result,
  whatsappText,
  className,
}: {
  result: ReturnType<typeof advice>;
  whatsappText: string;
  className?: string;
}) {
  const href = buildWhatsAppUrl(whatsappText);
  return (
    <Button asChild variant="hero" size="lg" className={className}>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent("whatsapp_click", { source: "course_advisor" })}
      >
        {result.cta}
      </a>
    </Button>
  );
}

function AdvisorResultAside({
  copy,
  result,
  transportLabel,
  issuedLabel,
  qualLabel,
  className,
}: {
  copy: PagesCopy["advisor"];
  result: ReturnType<typeof advice>;
  transportLabel: string;
  issuedLabel: string;
  qualLabel: string;
  className?: string;
}) {
  const whatsappText = buildAdvisorWhatsAppText(
    copy,
    transportLabel,
    issuedLabel,
    qualLabel,
    result,
  );
  return (
    <aside aria-live="polite" className={className}>
      <p className="font-display text-xs font-bold uppercase tracking-[0.16em] text-primary md:text-sm">
        {copy.result}
      </p>
      <p className="mt-2 font-display text-lg font-extrabold text-foreground md:mt-3 md:text-2xl">
        {result.title}
      </p>
      {result.subtitle ? (
        <p className="mt-1 text-sm font-semibold text-foreground md:mt-1.5 md:text-base">
          {result.subtitle}
        </p>
      ) : null}
      <p className="mt-2 text-sm leading-snug text-muted-foreground md:mt-3 md:text-base md:leading-normal">
        {result.text}
      </p>
      <AdvisorCtaButton
        result={result}
        whatsappText={whatsappText}
        className="mt-4 w-full md:mt-6 md:w-auto"
      />
    </aside>
  );
}

export function CourseAdvisor() {
  const advisor = useAdvisor();
  const {
    copy,
    transport,
    setTransport,
    issued,
    setIssued,
    qualification,
    setQualification,
    result,
    transportOptions,
    dateOptions,
    qualOptions,
  } = advisor;

  return (
    <section className="border-t border-border bg-background py-10 md:py-14 lg:py-[4.5rem] xl:py-24">
      <div
        id="kurs"
        className="container-page grid items-start gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-10"
      >
        <div className="rounded-md border border-border bg-card p-4 shadow-card md:p-6 lg:p-8">
          <h2 className="font-display text-2xl font-extrabold text-foreground md:text-3xl lg:text-4xl">
            {copy.title}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground md:mt-3 md:text-base">{copy.lead}</p>

          <AdvisorRadioGroup
            name="transport"
            legend={copy.typeLegend}
            options={transportOptions}
            value={transport}
            onChange={setTransport}
            className="mt-5 md:mt-6"
          />
          <AdvisorRadioGroup
            name="issued"
            legend={copy.dateLegend}
            options={dateOptions}
            value={issued}
            onChange={setIssued}
            className="mt-4 md:mt-5"
          />
          <AdvisorRadioGroup
            name="qualification"
            legend={copy.qualLegend}
            options={qualOptions}
            value={qualification}
            onChange={setQualification}
            className="mt-4 md:mt-5"
          />
        </div>

        <AdvisorResultAside
          copy={copy}
          result={result}
          transportLabel={transportOptions.find((o) => o.value === transport)?.label ?? ""}
          issuedLabel={dateOptions.find((o) => o.value === issued)?.label ?? ""}
          qualLabel={qualOptions.find((o) => o.value === qualification)?.label ?? ""}
          className="rounded-md border border-primary/40 bg-primary/10 p-4 md:p-5 lg:col-start-2 lg:row-start-1 lg:border-border lg:bg-card lg:p-6 lg:shadow-card lg:sticky lg:top-28 xl:p-8"
        />
      </div>
    </section>
  );
}

/** Компактный подбор курса для секции услуг на главной. */
export function CourseAdvisorCompact() {
  const {
    copy,
    transport,
    setTransport,
    issued,
    setIssued,
    qualification,
    setQualification,
    result,
    transportOptions,
    dateOptions,
    qualOptions,
  } = useAdvisor();

  return (
    <div
      id="kurs"
      className="rounded-xl border border-border bg-card/80 p-4 shadow-card backdrop-blur-sm md:p-6 lg:p-8"
    >
      <div className="flex flex-col gap-1.5 md:flex-row md:items-end md:justify-between md:gap-2">
        <h3 className="font-display text-xl font-extrabold text-foreground md:text-2xl lg:text-3xl">
          {copy.title}
        </h3>
        <p className="max-w-md text-xs text-muted-foreground md:text-right md:text-sm">
          {copy.lead}
        </p>
      </div>
      <AdvisorCompactGrid
        copy={copy}
        result={result}
        transport={transport}
        setTransport={setTransport}
        issued={issued}
        setIssued={setIssued}
        qualification={qualification}
        setQualification={setQualification}
        transportOptions={transportOptions}
        dateOptions={dateOptions}
        qualOptions={qualOptions}
      />
    </div>
  );
}

function AdvisorCompactGrid({
  copy,
  result,
  transport,
  setTransport,
  issued,
  setIssued,
  qualification,
  setQualification,
  transportOptions,
  dateOptions,
  qualOptions,
}: {
  copy: PagesCopy["advisor"];
  result: ReturnType<typeof advice>;
  transport: Transport;
  setTransport: (v: Transport) => void;
  issued: Issued;
  setIssued: (v: Issued) => void;
  qualification: Qualification;
  setQualification: (v: Qualification) => void;
  transportOptions: { value: Transport; label: string }[];
  dateOptions: { value: Issued; label: string }[];
  qualOptions: { value: Qualification; label: string }[];
}) {
  return (
    <div className="mt-4 grid gap-4 md:mt-6 md:grid-cols-3 md:gap-5 lg:gap-6 xl:grid-cols-[repeat(3,minmax(0,1fr))_minmax(0,1.15fr)]">
      <AdvisorRadioGroup
        name="transport-compact"
          legend={copy.typeLegend}
          options={transportOptions}
          value={transport}
          onChange={setTransport}
        />
        <AdvisorRadioGroup
          name="issued-compact"
          legend={copy.dateLegend}
          options={dateOptions}
          value={issued}
          onChange={setIssued}
        />
      <AdvisorRadioGroup
        name="qualification-compact"
        legend={copy.qualLegend}
        options={qualOptions}
        value={qualification}
        onChange={setQualification}
      />
      <AdvisorResultAside
        copy={copy}
        result={result}
        transportLabel={transportOptions.find((o) => o.value === transport)?.label ?? ""}
        issuedLabel={dateOptions.find((o) => o.value === issued)?.label ?? ""}
        qualLabel={qualOptions.find((o) => o.value === qualification)?.label ?? ""}
        className="flex flex-col rounded-lg border border-primary/40 bg-primary/10 p-4 md:col-span-3 md:p-5 xl:col-span-1 xl:col-start-4 xl:row-span-3 xl:row-start-1 xl:self-start"
      />
    </div>
  );
}
