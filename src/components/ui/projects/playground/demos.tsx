import cx from '@/utils/cx';

export const SESSION_SECONDS = 25 * 60;
const CALIBRATED_WEIGHT = 500;
const TEMP_COEFF = 0.0002;

const getShapeFormerReading = (temperature: number) => {
  const raw = CALIBRATED_WEIGHT * (1 + TEMP_COEFF * (temperature - 25));
  const compensated = raw / (1 + TEMP_COEFF * (temperature - 25));
  return { raw, compensated };
};

const formatTime = (seconds: number) => {
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  return `${minutes.toString().padStart(2, '0')}:${remainder.toString().padStart(2, '0')}`;
};

const Reading = ({ label, value }: { label: string; value: string }) => (
  <div className={'rounded-3 bg-toolbar-highlight p-3'}>
    <p className={'text-3xs text-tertiary-txt'}>{label}</p>
    <p className={'mt-1 font-mono text-xs text-primary-txt'}>{value}</p>
  </div>
);

interface ShapeFormerDemoProps {
  temperature: number;
  onTemperatureChange: (temperature: number) => void;
}

export const ShapeFormerDemo = ({
  temperature,
  onTemperatureChange,
}: ShapeFormerDemoProps) => {
  const reading = getShapeFormerReading(temperature);
  return (
    <div className={'flex h-full flex-col justify-between gap-5'}>
      <div className={'flex items-start justify-between gap-4'}>
        <div>
          <p className={'text-3xs font-semibold text-tertiary-txt'}>
            LOAD CELL · SIMULATED
          </p>
          <p className={'mt-1 font-mono text-2xl text-primary-txt'}>
            {reading.compensated.toFixed(2)}
            <span className={'ml-1 text-xs text-tertiary-txt'}>g</span>
          </p>
        </div>
        <span
          className={
            'rounded-full bg-tint-bg px-2.5 py-1 text-3xs font-medium text-primary-txt'
          }
        >
          Compensated
        </span>
      </div>
      <div className={'grid grid-cols-2 gap-3'} aria-live={'polite'}>
        <Reading label={'Raw'} value={`${reading.raw.toFixed(2)} g`} />
        <Reading
          label={'After compensation'}
          value={`${reading.compensated.toFixed(2)} g`}
        />
      </div>
      <label className={'flex flex-col gap-2'}>
        <span className={'flex justify-between text-3xs text-secondary-txt'}>
          <span>Sensor temperature</span>
          <span className={'font-mono text-primary-txt'}>{temperature}°C</span>
        </span>
        <input
          type={'range'}
          min={0}
          max={60}
          value={temperature}
          onChange={(event) => onTemperatureChange(Number(event.target.value))}
          aria-label={'Sensor temperature'}
          className={'w-full accent-accent'}
        />
      </label>
    </div>
  );
};

interface NutriNestDemoProps {
  servings: number;
  onServingsChange: (servings: number) => void;
}

export const NutriNestDemo = ({
  servings,
  onServingsChange,
}: NutriNestDemoProps) => {
  const calories = 520 * servings;
  const protein = 32 * servings;
  return (
    <div className={'flex h-full flex-col justify-between gap-5'}>
      <div className={'flex items-start justify-between gap-4'}>
        <div>
          <p className={'text-3xs font-semibold text-tertiary-txt'}>
            SAMPLE MEAL
          </p>
          <p className={'mt-1 text-lg font-semibold text-primary-txt'}>
            Power bowl
          </p>
        </div>
        <span
          className={
            'rounded-full bg-tint-bg px-2.5 py-1 text-3xs font-medium text-primary-txt'
          }
        >
          {servings} {servings === 1 ? 'serving' : 'servings'}
        </span>
      </div>
      <div className={'grid grid-cols-2 gap-3'} aria-live={'polite'}>
        <Reading label={'Energy'} value={`${calories} kcal`} />
        <Reading label={'Protein'} value={`${protein} g`} />
      </div>
      <div className={'flex items-center justify-between gap-3'}>
        <span className={'text-3xs text-secondary-txt'}>Adjust servings</span>
        <div className={'flex items-center gap-2'}>
          <button
            type={'button'}
            onClick={() => onServingsChange(Math.max(1, servings - 1))}
            disabled={servings === 1}
            aria-label={'Decrease servings'}
            className={cx(
              'size-8 rounded-full border border-divider',
              'text-primary-txt disabled:opacity-40',
            )}
          >
            −
          </button>
          <button
            type={'button'}
            onClick={() => onServingsChange(Math.min(4, servings + 1))}
            disabled={servings === 4}
            aria-label={'Increase servings'}
            className={cx(
              'size-8 rounded-full border border-divider',
              'text-primary-txt disabled:opacity-40',
            )}
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
};

interface TopNotchDemoProps {
  running: boolean;
  secondsLeft: number;
  onToggle: () => void;
}

export const TopNotchDemo = ({
  running,
  secondsLeft,
  onToggle,
}: TopNotchDemoProps) => {
  const progress = ((SESSION_SECONDS - secondsLeft) / SESSION_SECONDS) * 100;
  return (
    <div className={'flex h-full flex-col justify-between gap-5'}>
      <div
        className={cx(
          'mx-auto flex w-full max-w-64 items-center justify-between',
          'rounded-3xl bg-black px-4 py-3 text-white',
        )}
      >
        <div>
          <p className={'text-3xs text-white/60'}>
            {running ? 'FOCUS SESSION' : 'TOPNOTCH · TIMER'}
          </p>
          <p className={'mt-1 font-mono text-xl'}>{formatTime(secondsLeft)}</p>
        </div>
        <span
          className={cx(
            'size-2 rounded-full',
            running ? 'bg-green-400 motion-safe:animate-pulse' : 'bg-white/30',
          )}
          aria-hidden={'true'}
        />
      </div>
      <div className={'space-y-2'}>
        <div className={'h-1.5 overflow-hidden rounded-full bg-divider'}>
          <div
            className={
              'h-full rounded-full bg-accent transition-[width] duration-500'
            }
            style={{ width: `${progress}%` }}
          />
        </div>
        <p
          className={'text-center text-3xs text-tertiary-txt'}
          aria-live={'polite'}
        >
          {running ? 'Focus session running' : 'Ready for a 25 minute session'}
        </p>
      </div>
      <button
        type={'button'}
        onClick={onToggle}
        className={cx(
          'self-center rounded-full border border-divider px-4 py-2',
          'text-3xs font-medium text-primary-txt',
          'transition-colors hocus:bg-toolbar-highlight',
        )}
      >
        {running
          ? 'Pause session'
          : secondsLeft === 0
            ? 'Start again'
            : 'Start session'}
      </button>
    </div>
  );
};
