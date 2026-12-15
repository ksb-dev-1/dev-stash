"use client";

import { useState } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { createItem } from "@/actions/create-item";
import { ActionButton } from "@/components/action-button";
import { FormError } from "@/components/form-error";
import { Button } from "@/components/ui/button";
import { DialogClose, DialogFooter } from "@/components/ui/dialog";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ITEM_TYPES } from "@/lib/item-types";
import { cn } from "@/lib/utils";
import { type ItemFormValues, itemSchema } from "@/validation/item-validation";

const TYPE_OPTIONS = ITEM_TYPES.filter(
  ({ type }) => type !== "image" && type !== "file",
);

const TITLE_PLACEHOLDERS: Record<ItemFormValues["type"], string> = {
  snippet: "useDebounce hook",
  command: "Undo the last git commit",
  prompt: "Explain this code step by step",
  note: "Meeting notes",
  link: "Next.js documentation",
};

function RequiredMark() {
  return (
    <span aria-hidden="true" className="-ml-1 text-destructive">
      *
    </span>
  );
}

function TypeOption({ type }: { type: string }) {
  const option = ITEM_TYPES.find((itemType) => itemType.type === type);

  if (!option) return null;

  const Icon = option.icon;

  return (
    <span className="flex items-center gap-2">
      <Icon className={option.color} size={16} />
      {option.label}
    </span>
  );
}

export function NewItemForm({ onSuccess }: { onSuccess: () => void }) {
  "use no memo";

  const [error, setError] = useState<string | null>(null);

  const form = useForm<ItemFormValues>({
    resolver: zodResolver(itemSchema),
    defaultValues: {
      type: "snippet",
      title: "",
      description: "",
      content: "",
      language: "",
    },
  });

  const type = useWatch({ control: form.control, name: "type" });

  async function onSubmit(values: ItemFormValues) {
    setError(null);

    const result = await createItem(values);

    if (!result.ok) {
      setError(result.error);
      return;
    }

    toast.success("Item created.");
    onSuccess();
  }

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col gap-6"
    >
      <FormError message={error} />

      <FieldGroup>
        <Controller
          name="type"
          control={form.control}
          render={({ field }) => (
            <Field>
              <FieldLabel htmlFor={field.name}>Type</FieldLabel>
              <Select
                value={field.value}
                onValueChange={(value) => {
                  field.onChange(value);
                  form.clearErrors();
                }}
              >
                <SelectTrigger id={field.name} className="w-full">
                  <SelectValue>
                    {(value: string) => <TypeOption type={value} />}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {TYPE_OPTIONS.map((option) => (
                    <SelectItem key={option.type} value={option.type}>
                      <TypeOption type={option.type} />
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          )}
        />

        <Controller
          name="title"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>
                Title <RequiredMark />
              </FieldLabel>
              <Input
                {...field}
                id={field.name}
                required
                aria-invalid={fieldState.invalid}
                placeholder={TITLE_PLACEHOLDERS[type]}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="description"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>Description</FieldLabel>
              <Textarea
                {...field}
                value={field.value ?? ""}
                id={field.name}
                aria-invalid={fieldState.invalid}
                placeholder="Enter description"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        {type === "link" ? (
          <Controller
            name="url"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>
                  URL <RequiredMark />
                </FieldLabel>
                <Input
                  {...field}
                  value={field.value ?? ""}
                  id={field.name}
                  type="url"
                  required
                  aria-invalid={fieldState.invalid}
                  placeholder="https://example.com"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        ) : (
          <Controller
            name="content"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>
                  Content <RequiredMark />
                </FieldLabel>
                <Textarea
                  {...field}
                  value={field.value ?? ""}
                  id={field.name}
                  required
                  aria-invalid={fieldState.invalid}
                  className={cn(
                    "max-h-80 min-h-40",
                    (type === "snippet" || type === "command") && "font-mono",
                  )}
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        )}

        {type === "snippet" && (
          <Controller
            name="language"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Language</FieldLabel>
                <Input
                  {...field}
                  value={field.value ?? ""}
                  id={field.name}
                  aria-invalid={fieldState.invalid}
                  placeholder="typescript"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        )}
      </FieldGroup>

      <DialogFooter>
        <DialogClose
          render={
            <Button type="button" variant="outline">
              Cancel
            </Button>
          }
        />
        <ActionButton loading={form.formState.isSubmitting}>
          Create
        </ActionButton>
      </DialogFooter>
    </form>
  );
}
