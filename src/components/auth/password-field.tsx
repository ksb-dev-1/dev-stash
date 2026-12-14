"use client";

import { useLayoutEffect, useState } from "react";
import type { ReactNode } from "react";

import { EyeIcon, EyeOffIcon } from "lucide-react";
import type {
  ControllerFieldState,
  ControllerRenderProps,
  FieldPath,
  FieldValues,
} from "react-hook-form";

import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";

type PasswordFieldProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
> = {
  field: ControllerRenderProps<TFieldValues, TName>;
  fieldState: ControllerFieldState;
  label: string;
  placeholder?: string;
  autoComplete: "new-password" | "current-password";
  labelAction?: ReactNode;
};

export function PasswordField<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
>({
  field,
  fieldState,
  label,
  placeholder,
  autoComplete,
  labelAction,
}: PasswordFieldProps<TFieldValues, TName>) {
  const [visible, setVisible] = useState(false);

  useLayoutEffect(() => {
    return () => setVisible(false);
  }, []);

  return (
    <Field data-invalid={fieldState.invalid}>
      {labelAction ? (
        <div className="flex items-center justify-between">
          <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
          {labelAction}
        </div>
      ) : (
        <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
      )}
      <InputGroup>
        <InputGroupInput
          {...field}
          id={field.name}
          type={visible ? "text" : "password"}
          aria-invalid={fieldState.invalid}
          placeholder={placeholder}
          autoComplete={autoComplete}
        />
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            size="icon-xs"
            aria-label={visible ? "Hide password" : "Show password"}
            aria-pressed={visible}
            onClick={() => setVisible((v) => !v)}
          >
            {visible ? <EyeOffIcon /> : <EyeIcon />}
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
    </Field>
  );
}
