// lib/format.ts
export function centsToGTQ(cents: number) {
  return (cents / 100).toLocaleString("es-GT", {
    style: "currency",
    currency: "GTQ",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function classNames(...s: (string | false | null | undefined)[]) {
  return s.filter(Boolean).join(" ");
}
