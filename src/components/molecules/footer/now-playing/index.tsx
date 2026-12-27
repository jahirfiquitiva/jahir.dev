'use client';

import { Icon } from '@/components/atoms/icon';
import { spotify } from '@/components/icons';
import { useRequest } from '@/hooks/use-request';
import type { NowPlayingAPIResponse } from '@/types/spotify/request';
import cx from '@/utils/cx';

import { NowPlayingAlbumCover, NowPlayingLink } from './now-playing.styles';

const REFRESH_INTERVAL = 30_000;

export const FooterNowPlaying = () => {
  const { data } = useRequest<NowPlayingAPIResponse>('/api/now-playing', {
    refreshInterval: REFRESH_INTERVAL,
  });
  const { track, isPlaying } = data || {};

  // Nothing to show while loading, or when Spotify isn't connected.
  if (!track) return null;

  return (
    <NowPlayingLink
      title={`Listen to "${track.name}" by "${track.artist}" on Spotify`}
      href={track.url}
      openInNewTab
      data-umami-event={'Now Playing'}
      data-umami-event-from={'Footer'}
    >
      {track.image?.url ? (
        <NowPlayingAlbumCover
          alt={''}
          src={track.image.url}
          width={40}
          height={40}
          className={isPlaying ? 'motion-safe:animate-spin' : ''}
        />
      ) : null}
      <span className={'flex min-w-0 flex-1 flex-col'}>
        <span className={'flex items-center gap-1.5 text-tertiary-txt'}>
          <span
            aria-hidden={'true'}
            className={cx(
              'size-1.5 rounded-full',
              isPlaying
                ? 'bg-[#1ed760] motion-safe:animate-pulse'
                : 'bg-current opacity-50',
            )}
          />
          {isPlaying ? 'Listening now' : 'Last played'}
        </span>
        <span className={'truncate font-medium text-primary-txt'}>
          {track.name}
        </span>
        <span className={'truncate'}>{track.artist}</span>
      </span>
      <Icon
        path={spotify}
        className={'size-5 shrink-0 text-[#15803d] dark:text-[#1ed760]'}
      />
    </NowPlayingLink>
  );
};
