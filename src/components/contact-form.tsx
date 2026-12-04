"use client"

import { Button } from "@ui-sdk/react/button"
import { Field, FieldDescription, FieldError, FieldLabel } from "@ui-sdk/react/field"
import { Input } from "@ui-sdk/react/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectTrigger,
  SelectValue,
} from "@ui-sdk/react/select"
import { Textarea } from "@ui-sdk/react/textarea"
import { Check, ChevronDown, Send } from "lucide-react"
import { useEffect, useState } from "react"
import { site } from "@/content/site"
import { buildMailto, domains, openMailto } from "@/lib/contact"
import { buttonStyles } from "@/lib/styles"

const field = "flex flex-col gap-2"
const label = "text-sm font-medium text-ink-800 data-invalid:text-ember-600"
const control =
  "w-full rounded-xl border border-ink-950/15 bg-white px-4 py-3 text-[0.95rem] text-ink-950 transition placeholder:text-ink-700/55 hover:border-ink-950/30 focus-visible:border-ink-950 focus-visible:ring-4 focus-visible:ring-gold-400/35 focus-visible:outline-hidden data-invalid:border-ember-500 data-invalid:focus-visible:ring-ember-500/15"
const error = "text-sm text-ember-600"

function Required() {
  return (
    <span aria-hidden="true" className="text-ember-500">
      {" "}
      *
    </span>
  )
}

export function ContactForm() {
  const [domain, setDomain] = useState<string | null>(null)
  const [sent, setSent] = useState(false)

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("solution")
    if (requested && domains.some((item) => item.value === requested)) setDomain(requested)
  }, [])

  return (
    <form
      className="mt-8 space-y-5"
      onSubmit={(event) => {
        event.preventDefault()
        openMailto(buildMailto(new FormData(event.currentTarget)))
        setSent(true)
      }}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field name="nom" className={field}>
          <FieldLabel className={label}>
            Nom complet
            <Required />
          </FieldLabel>
          <Input required autoComplete="name" className={control} />
          <FieldError match="valueMissing" className={error}>
            Indiquez votre nom.
          </FieldError>
        </Field>
        <Field name="organisation" className={field}>
          <FieldLabel className={label}>
            Organisation
            <Required />
          </FieldLabel>
          <Input
            required
            autoComplete="organization"
            placeholder="Ministère, entreprise, ONG…"
            className={control}
          />
          <FieldError match="valueMissing" className={error}>
            Indiquez votre organisation.
          </FieldError>
        </Field>
        <Field name="fonction" className={field}>
          <FieldLabel className={label}>Fonction</FieldLabel>
          <Input autoComplete="organization-title" className={control} />
        </Field>
        <Field name="email" className={field}>
          <FieldLabel className={label}>
            Adresse e-mail
            <Required />
          </FieldLabel>
          <Input type="email" required autoComplete="email" className={control} />
          <FieldError match="valueMissing" className={error}>
            Indiquez votre adresse e-mail.
          </FieldError>
          <FieldError match="typeMismatch" className={error}>
            Saisissez une adresse valide, par exemple nom@domaine.td.
          </FieldError>
        </Field>
        <Field name="telephone" className={field}>
          <FieldLabel className={label}>Téléphone</FieldLabel>
          <Input type="tel" autoComplete="tel" placeholder="+235" className={control} />
        </Field>
        <Field name="domaine" className={field}>
          <FieldLabel className={label}>
            Domaine d&apos;intérêt
            <Required />
          </FieldLabel>
          <Select
            required
            items={domains}
            value={domain}
            onValueChange={setDomain}
            placeholder="Choisissez un domaine"
          >
            <SelectTrigger className={`${control} flex items-center justify-between gap-3 text-left data-open:border-ink-950 data-open:ring-4 data-open:ring-gold-400/35`}>
              <SelectValue className="truncate data-placeholder:text-ink-700/55" />
              <ChevronDown aria-hidden="true" className="size-4 shrink-0 text-ink-700/60" />
            </SelectTrigger>
            <SelectContent className="z-50 max-h-(--available-height) w-(--anchor-width) origin-(--transform-origin) overflow-y-auto rounded-2xl border border-ink-950/10 bg-white p-1.5 shadow-xl shadow-ink-950/15 transition-[opacity,scale] duration-150 data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0">
              {domains.map((item) => (
                <SelectItem
                  key={item.value}
                  value={item.value}
                  className="flex cursor-default items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-[0.95rem] text-ink-900 outline-hidden data-highlighted:bg-sand-100 data-selected:font-semibold"
                >
                  {item.label}
                  <SelectItemIndicator className="text-gold-700">
                    <Check aria-hidden="true" className="size-4" />
                  </SelectItemIndicator>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FieldError match="valueMissing" className={error}>
            Choisissez un domaine.
          </FieldError>
        </Field>
      </div>
      <Field name="message" className={field}>
        <FieldLabel className={label}>
          Votre projet
          <Required />
        </FieldLabel>
        <Textarea
          required
          autoResize
          placeholder="Contexte, objectifs, calendrier, nombre d'établissements ou de sites concernés…"
          className={`${control} min-h-36 max-h-80 resize-none`}
        />
        <FieldDescription className="text-sm text-ink-700/70">
          Quelques lignes suffisent&nbsp;: nous revenons vers vous pour préciser votre besoin.
        </FieldDescription>
        <FieldError match="valueMissing" className={error}>
          Décrivez votre projet en quelques mots.
        </FieldError>
      </Field>
      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-ink-700/70">
          Votre messagerie s&apos;ouvrira avec la demande pré-remplie.
        </p>
        <Button
          type="submit"
          data-agent-confirm="Ouvre la messagerie avec la demande de démonstration pré-remplie, prête à être envoyée"
          className={`group shrink-0 whitespace-nowrap ${buttonStyles.dark}`}
        >
          Envoyer la demande
          <Send aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Button>
      </div>
      <p role="status" className="text-sm font-medium text-ink-900">
        {sent
          ? `Votre messagerie s'ouvre avec votre demande. Si rien ne se passe, écrivez-nous à ${site.contact.email}.`
          : ""}
      </p>
    </form>
  )
}
