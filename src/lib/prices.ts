/**
 * Starting prices in US dollars, shown as "Starting at $X" on each service.
 * Set a number to show it, or null to show "Price on request".
 */
export const startingPrices: Record<
  | "colorChange" | "chromeDelete" | "roofWrap" | "accentWrap"
  | "ppfFront" | "ppfFull" | "ppfPartial" | "ppfColor"
  | "adWrap" | "adLettering"
  | "tintWindows"
  | "detailInterior" | "detailExterior" | "detailFull",
  number | null
> = {
  colorChange: 2500,
  chromeDelete: 300,
  roofWrap: 300,
  accentWrap: 150,
  ppfFront: 1500,
  ppfFull: 3000,
  ppfColor: 3500,
  ppfPartial: 150,
  adWrap: 1500,
  adLettering: 250,
  // Window tint from $50 (owner, 2026-12-22).
  tintWindows: 50,
  // Detailing (owner, 2026-12-22): interior from $149, exterior from $99, full from $199.
  detailInterior: 149,
  detailExterior: 99,
  detailFull: 199,
};
