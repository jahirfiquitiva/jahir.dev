'use client';

import { useReducedMotion } from 'framer-motion';
import { useTheme } from 'next-themes';
import { type FormEvent, useEffect, useRef, useState } from 'react';

import { OutlinedButton } from '@/components/atoms/button';
import cx from '@/utils/cx';

import { createDeskScene, type DeskScene } from './scene';

const PROMPTS = [
  'Build me a flow field that never repeats itself.',
  'Why does this only break in production?',
  'Turn my load cell readings into a live chart.',
  'Make it pop, but keep it accessible.',
];
const MAX_LENGTH = 140;
const MAX_HISTORY = 2;

interface Desk {
  text: string;
  history: Array<string>;
  promptIndex: number;
}

const submit = (desk: Desk): Desk => ({
  ...desk,
  text: '',
  history: [...desk.history, desk.text].slice(-MAX_HISTORY),
});

// Million's compiled blocks attach refs after effects run, so opt out.
// million-ignore
export const PromptDeskV1 = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<DeskScene | null>(null);
  const [desk, setDesk] = useState<Desk>({
    text: '',
    history: [],
    promptIndex: 0,
  });
  const [auto, setAuto] = useState(true);
  const [visible, setVisible] = useState(false);
  const [failed, setFailed] = useState(false);
  const { resolvedTheme } = useTheme();
  const reduceMotion = Boolean(useReducedMotion());
  // With reduced motion nothing types itself; a finished prompt is shown.
  const typing = auto && !reduceMotion;
  const text = auto && reduceMotion ? PROMPTS[0] : desk.text;
  const { history, promptIndex } = desk;

  // Typing or clicking a key takes over from the demo.
  const edit = (update: (current: string) => string) => {
    setAuto(false);
    setDesk((current) => ({
      ...current,
      text: update(auto ? '' : current.text).slice(0, MAX_LENGTH),
    }));
  };

  const send = () => {
    sceneRef.current?.pressKey('Enter');
    if (!auto && desk.text.trim()) setDesk(submit);
  };

  const onKeyClickRef = useRef<(id: string) => void>(() => undefined);
  onKeyClickRef.current = (id) => {
    if (id === 'Enter') {
      send();
      return;
    }
    sceneRef.current?.pressKey(id);
    if (id === 'Backspace') edit((current) => current.slice(0, -1));
    else if (id.length === 1) edit((current) => current + id);
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !resolvedTheme) return;
    try {
      sceneRef.current = createDeskScene(container, {
        isDark: resolvedTheme === 'dark',
        reduceMotion,
        onKeyClick: (id) => onKeyClickRef.current(id),
      });
    } catch {
      setFailed(true);
      return;
    }
    return () => {
      sceneRef.current?.dispose();
      sceneRef.current = null;
    };
  }, [resolvedTheme, reduceMotion]);

  // The theme and motion deps hand the current state to a rebuilt scene.
  useEffect(() => {
    sceneRef.current?.setScreen({ text, history });
  }, [text, history, resolvedTheme, reduceMotion]);

  useEffect(() => {
    sceneRef.current?.setActive(visible);
  }, [visible, resolvedTheme, reduceMotion]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!typing || !visible) return;
    const prompt = PROMPTS[promptIndex];
    const done = desk.text === prompt;
    const timer = window.setTimeout(
      () => {
        if (done) {
          sceneRef.current?.pressKey('Enter');
          setDesk((current) => ({
            ...submit(current),
            promptIndex: (current.promptIndex + 1) % PROMPTS.length,
          }));
          return;
        }
        // Start over when a visitor left their own text on the screen.
        const typed = prompt.startsWith(desk.text) ? desk.text : '';
        const next = prompt[typed.length];
        sceneRef.current?.pressKey(next);
        setDesk((current) => ({ ...current, text: typed + next }));
      },
      done ? 1800 : 60 + Math.random() * 90,
    );
    return () => window.clearTimeout(timer);
  }, [typing, visible, desk.text, promptIndex]);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    send();
  };

  return (
    <div className={'flex flex-col'}>
      <div
        ref={containerRef}
        role={'img'}
        aria-label={
          'A 3D desk with a PC, a monitor and a keyboard typing a prompt'
        }
        className={cx(
          'h-80 w-full overflow-hidden bg-background tablet-sm:h-[28rem]',
          failed && 'flex items-center justify-center p-6',
        )}
      >
        {failed ? (
          <p className={'font-mono text-xs text-primary-txt'}>&gt; {text}</p>
        ) : null}
      </div>
      <form
        onSubmit={onSubmit}
        className={
          'flex flex-wrap items-center gap-3 border-t border-divider p-3 tablet-sm:p-4'
        }
      >
        <input
          type={'text'}
          value={auto ? '' : desk.text}
          maxLength={MAX_LENGTH}
          autoComplete={'off'}
          aria-label={'Your prompt'}
          placeholder={'Type your own prompt'}
          onChange={(event) => {
            const { value } = event.target;
            const removed = !auto && value.length < desk.text.length;
            sceneRef.current?.pressKey(removed ? 'Backspace' : value.slice(-1));
            edit(() => value);
          }}
          className={cx(
            'min-w-0 flex-1 basis-56 rounded-2 border border-divider',
            'bg-background px-3 py-2 text-base text-primary-txt',
            'placeholder:text-tertiary-txt',
          )}
        />
        <OutlinedButton
          title={auto ? 'Pause' : 'Play demo'}
          onClick={() => setAuto(!auto)}
          className={'motion-reduce:hidden'}
          data-umami-event={'Lab: toggle prompt desk demo'}
        >
          {auto ? 'Pause' : 'Play demo'}
        </OutlinedButton>
      </form>
    </div>
  );
};
