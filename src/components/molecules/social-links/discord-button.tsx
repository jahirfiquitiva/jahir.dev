'use client';

import { useEffect, useState } from 'react';

import { Icon } from '@/components/atoms/icon';
import { discord } from '@/components/icons';
import cx from '@/utils/cx';

const DISCORD_USERNAME = 'manirmp';
const MESSAGE_DURATION = 2500;

// Discord has no public profile URL for usernames, so this copies it instead
// million-ignore
export const DiscordButton = () => {
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!message) return;
    const timeout = setTimeout(() => setMessage(''), MESSAGE_DURATION);
    return () => clearTimeout(timeout);
  }, [message]);

  const copyUsername = async () => {
    try {
      await navigator.clipboard.writeText(DISCORD_USERNAME);
      setMessage(`Copied: ${DISCORD_USERNAME}`);
    } catch {
      setMessage(`Discord: ${DISCORD_USERNAME}`);
    }
  };

  return (
    <span className={'relative inline-flex'}>
      <button
        type={'button'}
        title={`Copy Discord username (${DISCORD_USERNAME})`}
        aria-label={`Copy Discord username (${DISCORD_USERNAME})`}
        onClick={copyUsername}
        data-umami-event={'Social link'}
        data-umami-event-site={'Discord'}
        className={cx(
          'flex min-h-11 min-w-11 items-center justify-center rounded-full p-2',
          'cursor-pointer bg-transparent text-[#5865f2] dark:text-[#8891f7]',
          'transition-all duration-300 hover:scale-105 hover:shadow-md',
          'hover:bg-[#eef0fe] dark:hover:bg-[#1c2050]',
        )}
      >
        <Icon className={'size-5.5'} path={discord} />
      </button>
      <span
        role={'status'}
        className={cx(
          'pointer-events-none absolute bottom-full left-1/2 z-2 mb-1',
          '-translate-x-1/2 whitespace-nowrap rounded-1.5 px-2 py-1',
          'bg-primary-txt text-3xs font-medium text-background',
          'transition-opacity',
          message ? 'opacity-100' : 'opacity-0',
        )}
      >
        {message}
      </span>
    </span>
  );
};
