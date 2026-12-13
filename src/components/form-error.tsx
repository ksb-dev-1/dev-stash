import { cn } from "cn";
import { CircleAlertIcon } from "lucide-react";

import { Alert, AlertDescription } from "@/components/ui/alert";

type FormErrorProps = {
  message?: string | null;
  className?: string;
};

// One look for every error message in a form: light red background, icon,
// and a short fade-in. Renders nothing when there's no message.
export function FormError({ message, className }: FormErrorProps) {
  if (!message) return null;

  return (
    <Alert
      variant="destructive"
      className={cn(
        "border-destructive/30 bg-destructive/10 duration-200 animate-in fade-in-0 slide-in-from-top-1",
        className,
      )}
    >
      <CircleAlertIcon />
      <AlertDescription>{message}</AlertDescription>
    </Alert>
  );
}
