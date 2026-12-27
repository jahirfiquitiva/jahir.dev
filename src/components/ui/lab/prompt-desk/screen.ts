import * as THREE from 'three';

export interface DeskScreen {
  text: string;
  history: Array<string>;
}

export const MONO = 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
const SCREEN_W = 1024;
const SCREEN_H = 592;

const wrapText = (
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
) => {
  const lines = [''];
  // Splitting words that are wider than the screen keeps them visible.
  (text.match(/\S{1,30}|\s/g) || []).forEach((word) => {
    const next = lines[lines.length - 1] + word;
    if (ctx.measureText(next.trimEnd()).width > maxWidth) {
      lines.push(word.trimStart());
    } else {
      lines[lines.length - 1] = next;
    }
  });
  return lines;
};

export const createScreenTexture = () => {
  const canvas = document.createElement('canvas');
  canvas.width = SCREEN_W;
  canvas.height = SCREEN_H;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return { ctx: canvas.getContext('2d')!, texture };
};

export const drawScreen = (
  ctx: CanvasRenderingContext2D,
  screen: DeskScreen,
  accentCss: string,
  caretOn: boolean,
) => {
  const pad = 56;
  ctx.fillStyle = '#0b1019';
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
  ctx.fillStyle = '#161d2a';
  ctx.fillRect(0, 0, SCREEN_W, 64);
  ['#ff5f57', '#febc2e', '#28c840'].forEach((color, i) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(40 + i * 34, 32, 10, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.textBaseline = 'alphabetic';
  ctx.font = `500 26px ${MONO}`;
  ctx.fillStyle = '#94a3b8';
  ctx.textAlign = 'center';
  ctx.fillText('prompt', SCREEN_W / 2, 41);
  ctx.textAlign = 'left';

  const lineHeight = 60;
  ctx.font = `500 44px ${MONO}`;
  const indent = ctx.measureText('> ').width;
  const maxWidth = SCREEN_W - pad * 2 - indent;
  const lines = [...screen.history, screen.text].flatMap((entry, i) =>
    wrapText(ctx, entry, maxWidth).map((line, j) => ({
      line,
      first: j === 0,
      current: i === screen.history.length,
    })),
  );
  const shown = lines.slice(-8);
  shown.forEach(({ line, first, current }, i) => {
    const y = 134 + i * lineHeight;
    if (first) {
      ctx.fillStyle = current ? accentCss : '#475569';
      ctx.fillText('>', pad, y);
    }
    ctx.fillStyle = current ? '#f1f5f9' : '#64748b';
    ctx.fillText(line, pad + indent, y);
    if (caretOn && i === shown.length - 1) {
      ctx.fillStyle = accentCss;
      const x = pad + indent + ctx.measureText(line).width + 4;
      ctx.fillRect(x, y - 38, 22, 48);
    }
  });
};
