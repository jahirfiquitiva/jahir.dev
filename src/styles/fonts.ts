import localFont from 'next/font/local';

export const Inter = localFont({
  src: './../assets/fonts/InterVariable.woff2',
  variable: '--font-inter',
  display: 'swap',
  weight: '700',
});

export const Manrope = localFont({
  src: './../assets/fonts/InterVariable.woff2',
  variable: '--font-manrope',
  display: 'swap',
  weight: '700',
  preload: false,
});

export const Archivo = localFont({
  src: './../assets/fonts/ArchivoVariable.woff2',
  variable: '--font-display',
  display: 'swap',
  weight: '800 900',
  declarations: [{ prop: 'font-stretch', value: '62% 125%' }],
});

export const JetBrainsMono = localFont({
  src: './../assets/fonts/JetBrainsMonoVariable.woff2',
  variable: '--font-mono',
  display: 'swap',
  weight: '400 600',
});
