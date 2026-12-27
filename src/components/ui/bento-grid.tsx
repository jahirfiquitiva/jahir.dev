import type { ReactNode } from 'react';

import cx from '@/utils/cx';

export const BentoGrid = ({
  className,
  children,
}: {
  className?: string;
  children?: ReactNode;
}) => {
  return (
    <div
      className={cx(
        'mx-auto grid max-w-7xl grid-cols-1 gap-4 md:auto-rows-[18rem] md:grid-cols-3',
        className,
      )}
    >
      {children}
    </div>
  );
};

export const BentoGridItem = ({
  className,
  title,
  description,
  header,
  icon,
}: {
  className?: string;
  title?: string | ReactNode;
  description?: string | ReactNode;
  header?: ReactNode;
  icon?: ReactNode;
}) => {
  return (
    <div
      className={cx(
        'group/bento row-span-1 flex flex-col justify-between space-y-4',
        'rounded-xl border border-divider bg-background p-4',
        'transition duration-200 hover:shadow-xl',
        'dark:border-divider dark:bg-background dark:shadow-none',
        className,
      )}
    >
      {header}
      <div
        className={'transition duration-200 group-hover/bento:translate-x-2'}
      >
        {icon}
        {title ? (
          <div className={'mb-2 mt-2 font-sans font-bold text-secondary-txt'}>
            {title}
          </div>
        ) : null}
        {description ? (
          <div className={'font-sans text-xs font-normal text-tertiary-txt'}>
            {description}
          </div>
        ) : null}
      </div>
    </div>
  );
};
