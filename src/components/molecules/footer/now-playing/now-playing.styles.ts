import { Img } from '@/components/atoms/img';
import { Link } from '@/components/atoms/link';
import { tw } from '@/utils/cx';

export const NowPlayingLink = tw(Link)`
  flex flex-row items-center gap-3
  w-full max-w-72 p-2 pr-3
  rounded-3 border border-divider
  font-normal text-3xs leading-snug
  text-secondary-txt no-underline
  transition-colors group/music
  hocus:text-secondary-txt
  hocus:bg-toolbar-highlight
`;

export const NowPlayingAlbumCover = tw(Img)`
  size-10 shrink-0 rounded-full
  border border-divider
  motion-safe:[animation-duration:8s]
  group-hocus/music:[animation-play-state:paused]
`;
