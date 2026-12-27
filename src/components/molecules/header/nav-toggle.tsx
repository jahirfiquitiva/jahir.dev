import { tw, type TWComponentProps } from '@/utils/cx';

const NavToggleButton = tw.button`
  flex
  items-center
  justify-center
  min-h-11
  min-w-11
  p-2
  rounded-full
  transition-transform
  duration-300
  ease-out
  hocus:bg-toolbar-highlight
  group/nav-toggle
  [--move:0.3125rem]
  tablet-sm:hidden
  tablet-sm:invisible
  tablet-sm:select-none
  tablet-sm:pointer-events-none
`;

const MenuLine = tw.span.attrs({ 'aria-hidden': true })`
  w-[1.125rem]
  h-0.5
  rounded-full
  bg-secondary-txt
  transition-transform
  duration-300
  ease-out
  group-hocus/nav-toggle:bg-primary-txt
`;

export const NavToggle = (props: TWComponentProps<typeof NavToggleButton>) => {
  const expanded = Boolean(props['aria-expanded']);
  return (
    <NavToggleButton {...props} aria-expanded={expanded}>
      <div aria-hidden={'true'} className={'flex flex-col gap-0.75'}>
        <MenuLine
          className={expanded ? 'translate-y-[var(--move)] rotate-45' : ''}
        />
        <MenuLine className={expanded ? 'opacity-0' : ''} />
        <MenuLine
          className={
            expanded ? 'translate-y-[calc(var(--move)_*_-1)] -rotate-45' : ''
          }
        />
      </div>
    </NavToggleButton>
  );
};
