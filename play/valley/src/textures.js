import * as THREE from 'three';
import { makeCanvasTexture } from './utils.js';

function noiseDots(ctx, w, h, count, colors, size = 2) {
  for (let i = 0; i < count; i++) {
    ctx.fillStyle = colors[(Math.random() * colors.length) | 0];
    const s = size * (0.4 + Math.random() * 1.6);
    ctx.fillRect(Math.random() * w, Math.random() * h, s, s);
  }
}

export function grassTexture(repeat = 70) {
  return makeCanvasTexture(
    256,
    256,
    (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, '#3f6b34');
      g.addColorStop(0.5, '#4d7c3c');
      g.addColorStop(1, '#39612f');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 4200; i++) {
        const x = Math.random() * w;
        const y = Math.random() * h;
        const l = 1 + Math.random() * 3;
        ctx.strokeStyle = `hsla(${92 + Math.random() * 30}, ${32 + Math.random() * 24}%, ${
          24 + Math.random() * 24
        }%, ${0.25 + Math.random() * 0.5})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + (Math.random() - 0.5) * 2, y - l);
        ctx.stroke();
      }
      noiseDots(ctx, w, h, 500, ['#2f5329', '#5c8a47', '#6f9b55'], 1.5);
    },
    { repeat: [repeat, repeat] }
  );
}

export function pathTexture() {
  return makeCanvasTexture(
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = '#b7a482';
      ctx.fillRect(0, 0, w, h);
      noiseDots(ctx, w, h, 2600, ['#a89473', '#c7b494', '#8f7d60', '#d2c1a2'], 2.4);
      for (let i = 0; i < 90; i++) {
        ctx.fillStyle = `rgba(90, 78, 58, ${0.08 + Math.random() * 0.16})`;
        ctx.beginPath();
        ctx.arc(Math.random() * w, Math.random() * h, 2 + Math.random() * 7, 0, Math.PI * 2);
        ctx.fill();
      }
    },
    { repeat: [1, 1] }
  );
}

export function concreteTexture(repeat = 8) {
  return makeCanvasTexture(
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = '#9aa1a5';
      ctx.fillRect(0, 0, w, h);
      noiseDots(ctx, w, h, 5000, ['#8d9498', '#a6adb1', '#7d8488', '#b3b9bc'], 1.6);
      for (let i = 0; i < 12; i++) {
        ctx.strokeStyle = `rgba(70, 76, 80, ${0.08 + Math.random() * 0.14})`;
        ctx.lineWidth = 1 + Math.random() * 1.4;
        ctx.beginPath();
        let x = Math.random() * w;
        let y = Math.random() * h;
        ctx.moveTo(x, y);
        for (let k = 0; k < 5; k++) {
          x += (Math.random() - 0.5) * 46;
          y += (Math.random() - 0.5) * 46;
          ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(60, 68, 72, 0.12)';
      ctx.fillRect(0, 0, w, 3);
      ctx.fillRect(0, h - 3, w, 3);
      ctx.fillRect(0, 0, 3, h);
      ctx.fillRect(w - 3, 0, 3, h);
    },
    { repeat: [repeat, repeat] }
  );
}

export function woodTexture(repeat = [1, 1]) {
  return makeCanvasTexture(
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = '#8a5a35';
      ctx.fillRect(0, 0, w, h);
      const planks = 4;
      const ph = h / planks;
      for (let p = 0; p < planks; p++) {
        const base = 118 + Math.random() * 36;
        ctx.fillStyle = `rgb(${base + 20}, ${base * 0.62}, ${base * 0.4})`;
        ctx.fillRect(0, p * ph + 1, w, ph - 2);
        for (let i = 0; i < 30; i++) {
          ctx.strokeStyle = `rgba(74, 44, 22, ${0.08 + Math.random() * 0.22})`;
          ctx.lineWidth = 0.6 + Math.random();
          ctx.beginPath();
          const y = p * ph + Math.random() * ph;
          ctx.moveTo(0, y);
          ctx.bezierCurveTo(w * 0.3, y + (Math.random() - 0.5) * 5, w * 0.6, y + (Math.random() - 0.5) * 5, w, y);
          ctx.stroke();
        }
        ctx.fillStyle = 'rgba(50, 28, 12, 0.5)';
        ctx.fillRect(0, p * ph, w, 2);
      }
      for (let i = 0; i < 5; i++) {
        ctx.fillStyle = 'rgba(52, 30, 14, 0.4)';
        ctx.beginPath();
        ctx.ellipse(Math.random() * w, Math.random() * h, 5, 2.6, Math.random() * Math.PI, 0, Math.PI * 2);
        ctx.fill();
      }
    },
    { repeat }
  );
}

export function barkTexture() {
  return makeCanvasTexture(
    128,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = '#5b3f2a';
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 90; i++) {
        ctx.strokeStyle = `rgba(${38 + Math.random() * 40}, ${26 + Math.random() * 28}, ${16 + Math.random() * 20}, ${
          0.25 + Math.random() * 0.4
        })`;
        ctx.lineWidth = 1 + Math.random() * 3;
        const x = Math.random() * w;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.bezierCurveTo(x + (Math.random() - 0.5) * 16, h * 0.4, x + (Math.random() - 0.5) * 16, h * 0.7, x, h);
        ctx.stroke();
      }
    },
    { repeat: [2, 2] }
  );
}

export function shingleTexture() {
  return makeCanvasTexture(
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = '#4d4038';
      ctx.fillRect(0, 0, w, h);
      const rows = 8;
      const rh = h / rows;
      for (let r = 0; r < rows; r++) {
        const offset = r % 2 === 0 ? 0 : 18;
        for (let c = -1; c < 8; c++) {
          const x = c * 36 + offset;
          const shade = 54 + Math.random() * 26;
          ctx.fillStyle = `rgb(${shade + 14}, ${shade}, ${shade * 0.86})`;
          ctx.fillRect(x + 1, r * rh + 1, 34, rh - 3);
        }
        ctx.fillStyle = 'rgba(20, 16, 14, 0.5)';
        ctx.fillRect(0, r * rh, w, 2);
      }
    },
    { repeat: [4, 3] }
  );
}

export function corrugatedTexture() {
  return makeCanvasTexture(
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = '#62717c';
      ctx.fillRect(0, 0, w, h);
      for (let x = 0; x < w; x += 8) {
        const g = ctx.createLinearGradient(x, 0, x + 8, 0);
        g.addColorStop(0, 'rgba(255,255,255,0.10)');
        g.addColorStop(0.45, 'rgba(0,0,0,0.16)');
        g.addColorStop(0.7, 'rgba(255,255,255,0.05)');
        g.addColorStop(1, 'rgba(0,0,0,0.12)');
        ctx.fillStyle = g;
        ctx.fillRect(x, 0, 8, h);
      }
      noiseDots(ctx, w, h, 600, ['#556470', '#6f7e88'], 1.2);
    },
    { repeat: [6, 2] }
  );
}

export function metalTexture(repeat = [4, 4]) {
  return makeCanvasTexture(
    128,
    128,
    (ctx, w, h) => {
      ctx.fillStyle = '#8d959c';
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 900; i++) {
        ctx.strokeStyle = `rgba(${Math.random() > 0.5 ? 255 : 40}, ${Math.random() > 0.5 ? 255 : 50}, ${
          Math.random() > 0.5 ? 255 : 60
        }, 0.045)`;
        const y = Math.random() * h;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y + (Math.random() - 0.5) * 2);
        ctx.stroke();
      }
    },
    { repeat }
  );
}

export function tileTexture(repeat = [10, 7]) {
  return makeCanvasTexture(
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = '#cdd3d4';
      ctx.fillRect(0, 0, w, h);
      const n = 4;
      const s = w / n;
      for (let y = 0; y < n; y++) {
        for (let x = 0; x < n; x++) {
          const v = 198 + Math.random() * 26;
          ctx.fillStyle = `rgb(${v}, ${v + 3}, ${v + 4})`;
          ctx.fillRect(x * s + 1.5, y * s + 1.5, s - 3, s - 3);
          ctx.fillStyle = 'rgba(255,255,255,0.14)';
          ctx.fillRect(x * s + 1.5, y * s + 1.5, s - 3, 3);
        }
      }
      ctx.strokeStyle = '#a7b0b2';
      ctx.lineWidth = 2;
      for (let i = 0; i <= n; i++) {
        ctx.beginPath();
        ctx.moveTo(i * s, 0);
        ctx.lineTo(i * s, h);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i * s);
        ctx.lineTo(w, i * s);
        ctx.stroke();
      }
    },
    { repeat }
  );
}

export function beltTexture() {
  return makeCanvasTexture(
    256,
    128,
    (ctx, w, h) => {
      ctx.fillStyle = '#1d2227';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(120, 138, 150, 0.42)';
      ctx.lineWidth = 5;
      for (let x = -h; x < w + h; x += 34) {
        ctx.beginPath();
        ctx.moveTo(x, 4);
        ctx.lineTo(x + 22, h - 4);
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fillRect(0, 0, w, 6);
      ctx.fillRect(0, h - 6, w, 6);
    },
    { repeat: [8, 1] }
  );
}

export function soilTexture() {
  return makeCanvasTexture(
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = '#4c3826';
      ctx.fillRect(0, 0, w, h);
      noiseDots(ctx, w, h, 3800, ['#3a2b1d', '#5d4630', '#6b5038', '#2e2117'], 2.2);
    },
    { repeat: [3, 3] }
  );
}

export function asphaltTexture(repeat = [6, 3]) {
  return makeCanvasTexture(
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = '#3d4247';
      ctx.fillRect(0, 0, w, h);
      noiseDots(ctx, w, h, 5000, ['#343a3f', '#4a5056', '#2c3135'], 1.4);
      ctx.strokeStyle = 'rgba(220, 220, 220, 0.65)';
      ctx.lineWidth = 4;
      ctx.setLineDash([26, 22]);
      ctx.beginPath();
      ctx.moveTo(0, h / 2);
      ctx.lineTo(w, h / 2);
      ctx.stroke();
      ctx.setLineDash([]);
    },
    { repeat }
  );
}

export function smokeTexture() {
  return makeCanvasTexture(128, 128, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, w / 2);
    g.addColorStop(0, 'rgba(255,255,255,0.9)');
    g.addColorStop(0.45, 'rgba(255,255,255,0.35)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  });
}

export function glowTexture() {
  return makeCanvasTexture(128, 128, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    g.addColorStop(0, 'rgba(255, 236, 190, 0.95)');
    g.addColorStop(0.3, 'rgba(255, 205, 120, 0.5)');
    g.addColorStop(1, 'rgba(255, 190, 90, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  });
}

export function cloudTexture() {
  return makeCanvasTexture(256, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < 26; i++) {
      const x = 30 + Math.random() * (w - 60);
      const y = 40 + Math.random() * (h - 74);
      const r = 14 + Math.random() * 34;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, 'rgba(255,255,255,0.34)');
      g.addColorStop(0.55, 'rgba(255,255,255,0.15)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  });
}

export function signTexture(title, subtitle = '', { accent = '#7fe7ff', bg = '#08131c', width = 1024, height = 256 } = {}) {
  return makeCanvasTexture(
    width,
    height,
    (ctx) => {
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);
      const g = ctx.createLinearGradient(0, 0, width, 0);
      g.addColorStop(0, 'rgba(255,255,255,0.03)');
      g.addColorStop(0.45, 'rgba(255,255,255,0.12)');
      g.addColorStop(1, 'rgba(255,255,255,0.02)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, width, height);

      ctx.strokeStyle = accent;
      ctx.lineWidth = 6;
      ctx.strokeRect(14, 14, width - 28, height - 28);

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#f4fdff';
      ctx.font = `700 ${Math.floor(height * 0.36)}px "Bahnschrift", "Segoe UI", sans-serif`;
      ctx.fillText(title, width / 2, height * (subtitle ? 0.4 : 0.5));
      if (subtitle) {
        ctx.fillStyle = accent;
        ctx.font = `500 ${Math.floor(height * 0.15)}px "Microsoft YaHei", "Segoe UI", sans-serif`;
        ctx.fillText(subtitle, width / 2, height * 0.74);
      }
    },
    { repeat: [1, 1] }
  );
}
