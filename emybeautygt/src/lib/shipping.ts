export type ShippingType = "DEPOSITO" | "CONTRAENTREGA";

export function calcShipping(subtotalCents: number, type: ShippingType) {
  if (type === "DEPOSITO") {
    const shippingCents = 2500; // Q25
    const feeCents = 0;
    return { shippingCents, feeCents, totalCents: subtotalCents + shippingCents };
  } else {
    const shippingCents = 3000; // Q30
    const feeCents = Math.round(subtotalCents * 0.04); // 4%
    return { shippingCents, feeCents, totalCents: subtotalCents + shippingCents + feeCents };
  }
}
