/*
 * "What I build", drawn in code: an application assembles from wireframe to finished
 * product as progress runs from 0 to 1. This stands in for the rendered image sequence
 * until real frames are added (see PLACEHOLDERS.md), and matches its four stages.
 */
export interface Palette {
  ink: string;
  raised: string;
  paper: string;
  mute: string;
  rule: string;
  volt: string;
  cool: string;
}

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
/** 0 to 1 over the window [start, end] of progress. */
const span = (progress: number, start: number, end: number) =>
  clamp((progress - start) / (end - start));
const easeOut = (t: number) => 1 - (1 - t) ** 3;

interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
}

function roundRect(context: CanvasRenderingContext2D, box: Box, radius: number) {
  context.beginPath();
  context.roundRect(box.x, box.y, box.w, box.h, radius);
}

/** Strokes a rectangle's outline, drawn up to `amount` of its perimeter. */
function traceRect(context: CanvasRenderingContext2D, box: Box, amount: number) {
  if (amount <= 0) return;
  const perimeter = 2 * (box.w + box.h);
  context.setLineDash([perimeter * amount, perimeter]);
  context.strokeRect(box.x, box.y, box.w, box.h);
  context.setLineDash([]);
}

const LANGUAGES = ['English', 'हिन्दी', 'Português'];

export function drawAssembly(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  progress: number,
  palette: Palette,
) {
  if (width === 0 || height === 0) return;

  const structure = span(progress, 0.02, 0.27);
  const components = span(progress, 0.25, 0.5);
  const data = span(progress, 0.5, 0.75);
  const product = span(progress, 0.75, 0.98);

  // The window, which eases forward as the product comes together.
  const scale = 0.9 + 0.1 * easeOut(product);
  const frameW = Math.min(width * 0.92, height * 1.55) * scale;
  const frameH = frameW / 1.6;
  const fx = (width - frameW) / 2;
  const fy = (height - frameH) / 2;
  const unit = frameW / 100;

  const at = (x: number, y: number, w: number, h: number, label: string): Box => ({
    x: fx + x * unit,
    y: fy + y * unit,
    w: w * unit,
    h: h * unit,
    label,
  });

  const chrome = at(0, 0, 100, 4, '');
  const sidebar = at(0, 4, 18, 58.5, '<Navigation />');
  const header = at(18, 4, 82, 7, '<Toolbar />');
  const cards = [0, 1, 2].map((i) => at(21 + i * 26.3, 14, 24, 11, '<StatCard />'));
  const chart = at(21, 28, 46, 31, '<TrendChart />');
  const table = at(69.6, 28, 27.4, 31, '<DataTable />');
  const parts = [sidebar, header, ...cards, chart, table];

  context.lineWidth = 1;
  context.font = `${Math.max(10, unit * 1.25)}px "JetBrains Mono", ui-monospace, monospace`;
  context.textBaseline = 'middle';

  // Faint layout grid, the first thing on screen.
  context.globalAlpha = 0.5 * (1 - product * 0.6) * easeOut(structure);
  context.strokeStyle = palette.rule;
  for (let column = 0; column <= 12; column++) {
    const x = fx + (column / 12) * frameW;
    context.beginPath();
    context.moveTo(x, fy);
    context.lineTo(x, fy + frameH);
    context.stroke();
  }
  context.globalAlpha = 1;

  // Window frame
  context.strokeStyle = palette.mute;
  traceRect(context, { x: fx, y: fy, w: frameW, h: frameH, label: '' }, easeOut(structure));
  if (components > 0) {
    context.globalAlpha = components;
    context.fillStyle = palette.raised;
    context.fillRect(chrome.x, chrome.y, chrome.w, chrome.h);
    [0, 1, 2].forEach((dot) => {
      context.fillStyle = dot === 0 ? palette.volt : palette.rule;
      context.beginPath();
      context.arc(
        chrome.x + unit * (2 + dot * 2),
        chrome.y + chrome.h / 2,
        unit * 0.55,
        0,
        Math.PI * 2,
      );
      context.fill();
    });
    context.globalAlpha = 1;
  }

  // Each part: traced, then filled and labelled.
  parts.forEach((part, index) => {
    const trace = easeOut(clamp(structure * parts.length * 0.55 - index * 0.45));
    context.strokeStyle = palette.mute;
    context.setLineDash([unit * 0.6, unit * 0.6]);
    context.globalAlpha = 1 - components * 0.7;
    traceRect(context, part, trace);
    context.setLineDash([]);

    const fill = easeOut(clamp(components * parts.length * 0.6 - index * 0.5));
    if (fill > 0) {
      context.globalAlpha = fill;
      context.fillStyle = palette.raised;
      roundRect(context, part, unit * 0.8);
      context.fill();
      context.strokeStyle = palette.rule;
      context.stroke();
      context.globalAlpha = fill * (1 - data * 0.85);
      context.fillStyle = palette.mute;
      context.fillText(part.label, part.x + unit * 1.4, part.y + unit * 2.2);
    }
    context.globalAlpha = 1;
  });

  // Data arrives: a request travels in from the services and fills each part.
  if (data > 0) {
    // Services above the window
    const services = ['GraphQL', 'gRPC'];
    services.forEach((service, index) => {
      const sx = fx + frameW * (0.38 + index * 0.24);
      const sy = fy - unit * 7;
      context.globalAlpha = easeOut(span(data, 0, 0.3)) * (1 - product);
      context.strokeStyle = palette.cool;
      context.beginPath();
      context.roundRect(sx - unit * 6, sy - unit * 2, unit * 12, unit * 4, unit * 2);
      context.stroke();
      context.fillStyle = palette.cool;
      context.textAlign = 'center';
      context.fillText(service, sx, sy);
      context.textAlign = 'start';

      for (let pulse = 0; pulse < 3; pulse++) {
        const t = (data * 2.4 + pulse / 3 + index * 0.17) % 1;
        context.globalAlpha = Math.sin(t * Math.PI) * (1 - product);
        context.fillStyle = palette.cool;
        context.beginPath();
        context.arc(sx, sy + unit * 2 + t * unit * 22, unit * 0.45, 0, Math.PI * 2);
        context.fill();
      }
    });
    context.globalAlpha = 1;

    // Stat cards count up
    const values = [128, 46, 92];
    cards.forEach((card, index) => {
      const amount = easeOut(span(data, index * 0.1, 0.5 + index * 0.1));
      context.globalAlpha = amount;
      context.fillStyle = palette.mute;
      context.fillText(
        ['Orders', 'Regions', 'Complete'][index] ?? '',
        card.x + unit * 1.4,
        card.y + unit * 2.4,
      );
      context.fillStyle = index === 0 ? palette.volt : palette.paper;
      context.font = `600 ${unit * 3.4}px "Archivo Variable", system-ui, sans-serif`;
      const value = Math.round((values[index] ?? 0) * amount);
      context.fillText(
        index === 2 ? `${value}%` : String(value),
        card.x + unit * 1.4,
        card.y + unit * 7,
      );
      context.font = `${Math.max(10, unit * 1.25)}px "JetBrains Mono", ui-monospace, monospace`;
    });
    context.globalAlpha = 1;

    // Chart line draws across
    const points = 24;
    const reach = easeOut(span(data, 0.15, 0.85));
    context.strokeStyle = palette.volt;
    context.lineWidth = Math.max(1.5, unit * 0.3);
    context.beginPath();
    for (let i = 0; i <= points * reach; i++) {
      const t = i / points;
      const x = chart.x + unit * 2 + t * (chart.w - unit * 4);
      const y =
        chart.y +
        chart.h * 0.78 -
        (Math.sin(t * 5.2) * 0.12 + t * 0.5 + Math.sin(t * 13) * 0.04) * chart.h * 0.9;
      if (i === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    }
    context.stroke();
    context.lineWidth = 1;

    // Table rows fill in
    for (let row = 0; row < 8; row++) {
      const grow = easeOut(clamp(data * 10 - row * 0.9 - 1));
      const y = table.y + unit * 4.5 + row * unit * 3.2;
      context.fillStyle = row === 2 ? palette.volt : palette.rule;
      context.fillRect(
        table.x + unit * 1.4,
        y,
        (table.w - unit * 2.8) * grow * (0.55 + ((row * 37) % 45) / 100),
        unit * 1.2,
      );
    }

    // Navigation items
    for (let item = 0; item < 6; item++) {
      const grow = easeOut(clamp(data * 8 - item * 0.6));
      context.fillStyle = item === 1 ? palette.volt : palette.rule;
      context.fillRect(
        sidebar.x + unit * 2,
        sidebar.y + unit * (5 + item * 4),
        unit * 11 * grow,
        unit * 1.3,
      );
    }
  }

  // The finished product speaks three languages.
  if (product > 0) {
    const language =
      LANGUAGES[Math.min(LANGUAGES.length - 1, Math.floor(product * LANGUAGES.length))];
    context.globalAlpha = easeOut(span(product, 0, 0.3));
    context.fillStyle = palette.paper;
    context.font = `600 ${unit * 1.9}px "Archivo Variable", system-ui, sans-serif`;
    context.fillText('Operations', header.x + unit * 2, header.y + header.h / 2);
    context.textAlign = 'end';
    context.fillStyle = palette.volt;
    context.font = `${Math.max(10, unit * 1.35)}px "JetBrains Mono", ui-monospace, monospace`;
    context.fillText(
      `● ${language ?? ''}`,
      header.x + header.w - unit * 2,
      header.y + header.h / 2,
    );
    context.textAlign = 'start';

    // A soft glow under the finished window
    const glow = context.createRadialGradient(
      width / 2,
      fy + frameH,
      0,
      width / 2,
      fy + frameH,
      frameW * 0.6,
    );
    glow.addColorStop(0, palette.volt);
    glow.addColorStop(1, 'transparent');
    context.globalAlpha = 0.12 * product;
    context.globalCompositeOperation = 'destination-over';
    context.fillStyle = glow;
    context.fillRect(0, 0, width, height);
    context.globalCompositeOperation = 'source-over';
    context.globalAlpha = 1;
  }
}
