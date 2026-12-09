const menuPhotoWidths = [320, 400, 560, 750, 960, 1200, 1440] as const;

export function menuPhotoSrc(photo: number, width: (typeof menuPhotoWidths)[number] = 750) {
  return `/images/menu-black-studio-v1/${width}/DSCF${photo}.webp`;
}

export function menuPhotoSrcSet(photo: number) {
  return menuPhotoWidths.map((width) => `${menuPhotoSrc(photo, width)} ${width}w`).join(", ");
}
