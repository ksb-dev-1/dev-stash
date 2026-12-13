import type { ComponentProps } from "react";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

type ActionButtonProps = ComponentProps<typeof Button> & {
  loading?: boolean;
};

// A submit button that shows a spinner and can't be clicked twice while a
// request is running.
export function ActionButton({
  loading = false,
  disabled,
  children,
  type = "submit",
  ...props
}: ActionButtonProps) {
  return (
    <Button
      type={type}
      disabled={loading || disabled}
      aria-busy={loading}
      {...props}
    >
      {loading && <Spinner />}
      {children}
    </Button>
  );
}
