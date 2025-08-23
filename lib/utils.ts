import { clsx, type ClassValue } from "clsx";
import { FieldValues, Path, UseFormSetError } from "react-hook-form";
import { toast } from "sonner";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function setApiErrors<T extends FieldValues>(
  errors: CustomErrorItem[],
  setError: UseFormSetError<T>
): string | undefined {
  let firstField: string | undefined;
  errors.forEach(({ path, msg }) => {
    if (path && msg) {
      setError(path as Path<T>, { type: "server", message: msg });
      if (firstField === undefined) firstField = path;
      toast.error(msg);
    }
  });
  return firstField;
}
