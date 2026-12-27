import type { StaticImageData } from 'next/image';

import seminar from '@/assets/images/about/1.jpeg';
import office from '@/assets/images/about/2.jpeg';
import workshop from '@/assets/images/about/3.jpeg';
import { Img } from '@/components/atoms/img';
import cx from '@/utils/cx';

interface GalleryPhoto {
  src: StaticImageData;
  alt: string;
  // Tilt of the card, and which part of the photo the portrait crop keeps.
  className: string;
  position: string;
}

const photos: Array<GalleryPhoto> = [
  {
    src: seminar,
    alt: 'Mani working on a laptop in front of a SITCA sign',
    className: 'rotate-[7deg]',
    position: '85% 50%',
  },
  {
    src: office,
    alt: 'Mani in an orange t-shirt, smiling while working on a laptop',
    className: '-rotate-[4deg]',
    position: '10% 50%',
  },
  {
    src: workshop,
    alt: 'Mani typing on a laptop at a wooden table with a paper cup',
    className: 'rotate-[2deg]',
    position: '62% 50%',
  },
];

export const Gallery = () => (
  <ul
    aria-label={'Photos of Mani'}
    className={'flex max-w-xl list-none px-2 py-4'}
  >
    {photos.map((photo) => (
      <li
        key={photo.alt}
        className={cx(
          'relative min-w-0 flex-1 rounded-2 border border-divider',
          'bg-background p-1.5 pb-6 shadow-lg',
          'tablet-sm:p-2.5 tablet-sm:pb-10 [&:not(:first-child)]:-ml-2',
          'transition-transform duration-300 ease-out',
          'hover:z-1 hover:rotate-0 hover:scale-105',
          'motion-reduce:transition-none',
          photo.className,
        )}
      >
        <Img
          src={photo.src}
          alt={photo.alt}
          sizes={'(min-width: 596px) 400px, 60vw'}
          className={'aspect-[3/4] w-full'}
          style={{ objectPosition: photo.position }}
          priority
        />
      </li>
    ))}
  </ul>
);
