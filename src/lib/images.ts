/**
 * Site photos. Paths are WITHOUT extension: each photo has -640.webp and -1280.webp versions
 * in /public/images/work, made by `python3 scripts/optimize-images.py` from the original JPG.
 * `w`/`h` are the original pixel size, `alt` describes the photo for Google and screen readers.
 */
export type Photo = { src: string; w: number; h: number; alt: string };

export const photos = {
  matteBlack: { src: "/images/work/wrap-matte-black", w: 1081, h: 1600, alt: "Car wrapped in matte black vinyl" },
  ppfInstall: { src: "/images/work/ppf-install", w: 576, h: 490, alt: "Installer applying clear paint protection film to a black car's fender" },
  blueFront: { src: "/images/work/wrap-blue-front", w: 1320, h: 1464, alt: "BMW 5 Series wrapped in satin blue vinyl, front view in the studio" },
  blueDetail: { src: "/images/work/wrap-blue-detail", w: 903, h: 1600, alt: "Close-up of a satin blue vinyl wrap on a BMW" },
  glsFront: { src: "/images/work/gls-matte-ppf-front", w: 808, h: 1132, alt: "Mercedes-Benz GLS with matte paint protection film, front view" },
  glsHeadlight: { src: "/images/work/gls-matte-ppf-headlight", w: 768, h: 1124, alt: "Matte paint protection film around the headlight of a Mercedes-Benz GLS" },
  glsSide: { src: "/images/work/gls-matte-ppf-side", w: 692, h: 1144, alt: "Mercedes-Benz GLS side with matte paint protection film" },
  glsTaillight: { src: "/images/work/gls-matte-ppf-taillight", w: 756, h: 1120, alt: "Matte paint protection film on the rear of a Mercedes-Benz GLS" },
  purpleBmw: { src: "/images/work/wrap-purple-bmw", w: 876, h: 579, alt: "BMW sedan wrapped in satin purple vinyl in the studio" },
  detailInterior: { src: "/images/work/detailing-jeep-interior", w: 1320, h: 1945, alt: "Clean Jeep Grand Cherokee interior after detailing" },
  detailWheel: { src: "/images/work/detailing-bmw-steering-wheel", w: 1320, h: 1442, alt: "BMW steering wheel and dashboard after interior detailing" },
  tintTaillights: { src: "/images/work/tint-taillights-before-after", w: 1600, h: 1200, alt: "BMW 5 Series taillights side by side: stock on the left, tinted on the right" },
  tintTaillight: { src: "/images/work/tint-taillight", w: 1200, h: 1600, alt: "Tinted BMW 5 Series taillight" },
} satisfies Record<string, Photo>;

export const images = {
  /** Background photo of the home page hero. */
  hero: photos.glsFront,
  services: { wraps: photos.matteBlack, ppf: photos.glsFront, detailing: photos.detailInterior, tint: photos.tintTaillights },
  /** "Our work" grid on the home page: film work only. */
  work: [photos.glsFront, photos.blueFront, photos.matteBlack, photos.glsHeadlight, photos.purpleBmw, photos.blueDetail, photos.glsSide, photos.glsTaillight],
};
