/* eslint-disable max-len */
import type { ComponentProps } from 'react';

import { github } from '@/components/icons';
import { CONTACT_EMAIL } from '@/constants';
import cx from '@/utils/cx';

import { SocialLink } from './social-link';

interface SocialLinksProps extends ComponentProps<'ul'> {
  showYouTube?: boolean;
}

export const SocialLinks = (props: SocialLinksProps) => {
  return (
    <ul
      className={cx(
        'flex flex-wrap justify-center items-center gap-3 sm:gap-4 mr-10s',
        props.className,
      )}
    >
      <span
        className={
          'absolute bottom-[-1.8rem] text-xs opacity-0 group-hover:opacity-100 transition-opacity'
        }
      >
        GitHub
      </span>
      <li>
        <SocialLink
          title={'GitHub'}
          href={'https://github.com/maniramezanpour'}
          iconPath={github}
          className={cx(
            'group size-10 sm:size-11 rounded-full flex items-center justify-center transition-all duration-300',
            'bg-transparent text-[#333] dark:text-[#ebebeb]',
            'hover:bg-[#ebebeb] hover:text-[#333] dark:hover:bg-[#333] dark:hover:text-[#ebebeb]',
            'hover:scale-105 hover:shadow-md',
          )}
        />
      </li>

      <li>
        <SocialLink
          title={'LinkedIn'}
          href={'https://www.linkedin.com/in/mani-ramezanpour-618602449/'}
          iconPath={
            'M21 21v-7.2c0-2.4-2-4.4-4.4-4.4-1.1 0-2.5.7-3.1 1.8V9.7H9.7V21h3.8v-6.7c0-1 .8-1.9 1.9-1.9 1 0 1.9.8 1.9 1.9V21H21M5.3 7.6c1.3 0 2.3-1 2.3-2.3C7.6 4 6.5 3 5.3 3 4 3 3 4 3 5.3c0 1.2 1 2.3 2.3 2.3M7.2 21V9.7H3.4V21h3.8z'
          }
          className={cx(
            'group size-10 sm:size-11 rounded-full flex items-center justify-center transition-all duration-300',
            'bg-transparent text-[#0C66C2]',
            'hover:bg-[#e7f0f9] dark:hover:bg-[#031f3a]',
            'hover:scale-105 hover:shadow-md',
          )}
        />
      </li>

      <li>
        <SocialLink
          title={'𝕏 (formerly Twitter)'}
          href={'https://twitter.com/manirmps'}
          className={cx(
            'group size-10 sm:size-11 rounded-full flex items-center justify-center transition-all duration-300',
            'bg-transparent text-[#1471a9] dark:text-[#1da1f2]',
            'hover:bg-[#e8f6fe] dark:hover:bg-[#093049]',
            'hover:scale-105 hover:shadow-md',
          )}
        >
          <span className={'text-lg font-semibold leading-none select-none'}>
            𝕏
          </span>
        </SocialLink>
      </li>

      <li>
        <SocialLink
          title={'Instagram'}
          href={'https://instagram.com/manirmps'}
          iconPath={
            'M7.8,2H16.2C19.4,2 22,4.6 22,7.8V16.2A5.8,5.8 0 0,1 16.2,22H7.8C4.6,22 2,19.4 2,16.2V7.8A5.8,5.8 0 0,1 7.8,2M7.6,4A3.6,3.6 0 0,0 4,7.6V16.4C4,18.39 5.61,20 7.6,20H16.4A3.6,3.6 0 0,0 20,16.4V7.6C20,5.61 18.39,4 16.4,4H7.6M17.25,5.5A1.25,1.25 0 0,1 18.5,6.75A1.25,1.25 0 0,1 17.25,8A1.25,1.25 0 0,1 16,6.75A1.25,1.25 0 0,1 17.25,5.5M12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7Z'
          }
          className={cx(
            'group size-10 sm:size-11 rounded-full flex items-center justify-center transition-all duration-300',
            'bg-transparent text-[#ae3077]',
            'hover:bg-[#f9ebf3] dark:hover:bg-[#3a1028]',
            'hover:scale-105 hover:shadow-md',
          )}
        />
      </li>

      {props.showYouTube ? (
        <li>
          <SocialLink
            title={'YouTube'}
            href={'https://www.youtube.com/@kilobitlab'}
            iconPath={
              'M10,15L15.19,12L10,9V15M21.56,7.17C21.69,7.64 21.78,8.27 21.84,9.07C21.91,9.87 21.94,10.56 21.94,11.16L22,12C22,14.19 21.84,15.8 21.56,16.83C21.31,17.73 20.73,18.31 19.83,18.56C19.36,18.69 18.5,18.78 17.18,18.84C15.88,18.91 14.69,18.94 13.59,18.94L12,19C7.81,19 5.2,18.84 4.17,18.56C3.27,18.31 2.69,17.73 2.44,16.83C2.31,16.36 2.22,15.73 2.16,14.93C2.09,14.13 2.06,13.44 2.06,12.84L2,12C2,9.81 2.16,8.2 2.44,7.17C2.69,6.27 3.27,5.69 4.17,5.44C4.64,5.31 5.5,5.22 6.82,5.16C8.12,5.09 9.31,5.06 10.41,5.06L12,5C16.19,5 18.8,5.16 19.83,5.44C20.73,5.69 21.31,6.27 21.56,7.17Z'
            }
            className={cx(
              'group size-10 sm:size-11 rounded-full flex items-center justify-center transition-all duration-300',
              'bg-transparent text-[#d90000] dark:text-[#ff4e45]',
              'hover:bg-[#fdeaea] dark:hover:bg-[#3d1010]',
              'hover:scale-105 hover:shadow-md',
            )}
          />
        </li>
      ) : null}

      <li>
        <SocialLink
          title={'Email'}
          href={`mailto:${CONTACT_EMAIL}`}
          iconPath={
            'm20 8-8 5-8-5V6l8 5 8-5m0-2H4c-1.11 0-2 .89-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Z'
          }
          className={cx(
            'group size-10 sm:size-11 rounded-full flex items-center justify-center transition-all duration-300',
            'bg-transparent text-[#356AC4]',
            'hover:bg-[#ecf3fe] dark:hover:bg-[#142849]',
            'hover:scale-105 hover:shadow-md',
          )}
        />
      </li>
    </ul>
  );
};
