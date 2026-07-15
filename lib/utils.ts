type ClassValue = string | number | null | undefined | false;

/**
 * Joins class names, filtering out falsy values.
 * Deliberately dependency-free (no clsx/tailwind-merge) to keep the
 * install surface small.
 */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}
