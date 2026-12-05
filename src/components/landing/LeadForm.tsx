import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLocale } from "@/i18n/locale";
import { canonicalLeadPageUrl, resolveBitrixFormKey } from "@/lib/bitrix";
import { submitBitrixLead } from "@/lib/bitrix-api";
import { BitrixClickEmbed, openBitrixClickForm } from "@/components/bitrix/BitrixClickEmbed";
import { getUtmTags, formatUtmTags } from "@/lib/utm";
import { trackEvent } from "@/lib/analytics";

function leadSchema(m: ReturnType<typeof useLocale>["m"]) {
  return z.object({
    name: z.string().trim().min(2, m.form.errName).max(80, m.form.errNameLong),
    phone: z
      .string()
      .trim()
      .regex(/^[+\d][\d\s()-]{7,20}$/, m.form.errPhone),
  });
}

type Errors = {
  name?: string;
  phone?: string;
};

const fieldClass =
  "h-13 rounded-md border-input bg-background-deep/50 text-base transition-colors focus-visible:border-primary/60";

export function LeadForm({
  title,
  defaultService = "",
  formId,
  plain = false,
}: {
  title?: string;
  defaultService?: string;
  formId?: string;
  plain?: boolean;
}) {
  const navigate = useNavigate();
  const { m, locale } = useLocale();
  const schema = leadSchema(m);
  const formTitle = title ?? m.form.title;
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitFailed, setSubmitFailed] = useState(false);
  const [showBitrixEmbed, setShowBitrixEmbed] = useState(false);
  const service = defaultService;
  const bitrixFormKey = resolveBitrixFormKey(service);
  const bitrixTriggerId = `${formId ?? "lead"}-b24`;

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const parsed = schema.safeParse({
      name: data.get("name"),
      phone: data.get("phone"),
    });
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof Errors;
        next[key] ??= issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});

    const serviceLabel = service
      ? (m.services[service as keyof typeof m.services]?.title ?? service)
      : "";

    const openBitrixWithContext = async () => {
      try {
        const utmLine = formatUtmTags(getUtmTags());
        const clip = [parsed.data.name, parsed.data.phone, serviceLabel, utmLine ? `UTM: ${utmLine}` : ""]
          .filter(Boolean)
          .join("\n");
        if (clip && navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(clip);
        }
      } catch {
        /* clipboard optional */
      }
      setShowBitrixEmbed(true);
      await new Promise((r) => window.setTimeout(r, 400));
      const opened = await openBitrixClickForm(bitrixTriggerId);
      if (opened) {
        trackEvent("bitrix_open", { form: bitrixFormKey });
        toast.message(
          serviceLabel ? `${m.form.bitrixConfirm} ${serviceLabel}` : m.form.bitrixConfirm,
        );
        return true;
      }
      return false;
    };

    const run = async () => {
      setSubmitting(true);
      try {
        const formKey = service ? resolveBitrixFormKey(service) : "consult";
        const pageUrl =
          typeof window !== "undefined"
            ? canonicalLeadPageUrl(window.location.href)
            : "https://cod95.com";
        const isLocal =
          typeof window !== "undefined" &&
          /^(localhost|127\.0\.0\.1)$/i.test(window.location.hostname);

        if (isLocal) {
          const opened = await openBitrixWithContext();
          if (!opened) {
            setSubmitFailed(true);
            toast.error(m.form.errSubmit);
          }
          return;
        }

        const utm = formatUtmTags(getUtmTags());
        const result = await submitBitrixLead(formKey, {
          name: parsed.data.name,
          phone: parsed.data.phone,
          serviceLabel,
          pageUrl,
          locale,
          ...(utm ? { utm } : {}),
        });

        if (result.ok) {
          trackEvent("lead_submit", { form: formKey });
          form.reset();
          void navigate({ to: "/spasibo" });
          return;
        }

        setSubmitFailed(true);
        const opened = await openBitrixWithContext();
        if (!opened) toast.error(m.form.errSubmit);
      } finally {
        setSubmitting(false);
      }
    };

    void run();
  };

  const openFallbackForm = () => {
    setShowBitrixEmbed(true);
    window.setTimeout(() => {
      void openBitrixClickForm(bitrixTriggerId).then((opened) => {
        if (opened) {
          trackEvent("bitrix_open", { form: bitrixFormKey });
          toast.message(m.form.bitrixFallback);
        } else toast.error(m.form.bitrixAltUnavailable);
      });
    }, 300);
  };

  return (
    <form
      id={formId}
      onSubmit={onSubmit}
      noValidate
      className={plain ? "space-y-0" : "glass rounded-md p-6 shadow-card md:p-12"}
      aria-label={formTitle || m.form.title}
    >
      {formTitle ? (
        <p className="mb-8 font-display text-2xl font-extrabold tracking-[-0.03em] text-foreground md:text-3xl">
          {formTitle}
        </p>
      ) : null}
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label
            htmlFor={`${formId ?? "lead"}-name`}
            className="font-display font-semibold text-foreground"
          >
            {m.form.name}
          </Label>
          <Input
            id={`${formId ?? "lead"}-name`}
            name="name"
            autoComplete="name"
            placeholder={m.form.namePh}
            className={fieldClass}
            aria-invalid={!!errors.name}
          />
          {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
        </div>
        <div className="space-y-2">
          <Label
            htmlFor={`${formId ?? "lead"}-phone`}
            className="font-display font-semibold text-foreground"
          >
            {m.form.phone}
          </Label>
          <Input
            id={`${formId ?? "lead"}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder={m.form.phonePh}
            className={fieldClass}
            aria-invalid={!!errors.phone}
          />
          {errors.phone && <p className="text-sm text-destructive">{errors.phone}</p>}
        </div>
      </div>
      {service ? <input type="hidden" name="service" value={service} /> : null}
      <Button type="submit" variant="hero" size="xl" className="mt-6 w-full" disabled={submitting}>
        {submitting ? m.form.submitting : m.form.submit}
      </Button>
      <p className="mt-4 text-sm text-ink-soft">
        {m.form.consentPrefix}{" "}
        <Link
          to="/politika-konfidencialnosti"
          className="font-medium text-primary underline-offset-2 hover:underline"
        >
          {m.form.consentLink}
        </Link>
        {m.form.consentSuffix}
      </p>
      {submitFailed ? (
        <button
          type="button"
          className="mt-3 w-full text-center text-sm font-medium text-primary underline-offset-4 hover:underline"
          onClick={openFallbackForm}
        >
          {m.form.bitrixAlt}
        </button>
      ) : null}
      {showBitrixEmbed ? (
        <BitrixClickEmbed key={bitrixFormKey} formKey={bitrixFormKey} triggerId={bitrixTriggerId} />
      ) : null}
    </form>
  );
}
