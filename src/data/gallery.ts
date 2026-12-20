export interface GalleryPhoto {
  /** File in public/gallery-photos. */
  image: string;
  title: string;
  product: string;
  /** The image's real size in pixels, so the page does not jump while loading. */
  width: number;
  height: number;
}

// Finished SmartBlindsKC jobs only. To add one, put the photo in public/gallery-photos and list it here.
export const galleryPhotos: GalleryPhoto[] = [
  { image: 'two-story-wall.webp', title: 'Two-story living room', product: 'Zebra shades', width: 900, height: 1600 },
  { image: 'bay-window.webp', title: 'Bay window', product: 'Zebra shades', width: 1400, height: 1116 },
  { image: 'kitchen-window.webp', title: 'Kitchen window', product: 'Zebra shade', width: 1400, height: 1572 },
  { image: 'zebra-and-sheers.webp', title: 'Layered living room', product: 'Zebra shades with sheer curtains', width: 1400, height: 1407 },
  { image: 'great-room.webp', title: 'Great room', product: 'Zebra shades', width: 1400, height: 676 },
  { image: 'printed-shade.webp', title: 'Custom picture shade', product: 'Printed roller shade', width: 1400, height: 1443 },
  { image: 'patio-door.webp', title: 'Patio door', product: 'Vertical sheer blinds', width: 1080, height: 1240 },
  { image: 'tall-windows.webp', title: 'Tall windows', product: 'Zebra shades', width: 832, height: 1600 },
  { image: 'three-levels.webp', title: 'Three levels of windows', product: 'Zebra shades', width: 580, height: 860 },
  { image: 'arched-window.webp', title: 'Arched window', product: 'Zebra shades', width: 1024, height: 576 },
];

export const photoUrl = (photo: GalleryPhoto) => `/gallery-photos/${photo.image}`;
