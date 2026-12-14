// Fold geometry and flight adapted from public/assets/Ilham-Paper-Plane.html.
const clamp = (v: number) => Math.max(0, Math.min(1, v));
const ease = (v: number) => v * v * (3 - 2 * v);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/* the page as a sheet (flat) and as a paper dart: [flat x,y] -> [plane x,y,z] */
const V: Record<string, [number[], number[]]> = {
  N: [
    [0, -170],
    [0, -175, 0],
  ],
  A: [
    [-45, 170],
    [-10, 135, 0],
  ],
  B: [
    [45, 170],
    [10, 135, 0],
  ],
  T: [
    [0, 170],
    [0, 140, -75],
  ],
  L: [
    [-170, 170],
    [-145, 170, 20],
  ],
  R: [
    [170, 170],
    [145, 170, 20],
  ],
  C: [
    [-170, -170],
    [-48, 95, 6],
  ],
  D: [
    [170, -170],
    [48, 95, 6],
  ],
};
const F = [
  ["N", "L", "A"],
  ["N", "B", "R"],
  ["N", "A", "T"],
  ["N", "T", "B"],
  ["N", "C", "L"],
  ["N", "R", "D"],
];

function vertex(k: string, f: number) {
  const [a, b] = V[k],
    corner = k === "C" || k === "D",
    t = ease(corner ? clamp(f * 2) : clamp((f - 0.35) / 0.65));
  return [
    mix(a[0], b[0], t),
    mix((a[1] * 286) / 340, b[1], t),
    mix(0, b[2], t) + (corner ? Math.sin(Math.PI * t) * 90 : 0),
  ];
}
function rotate([x, y, z]: number[], roll: number, yaw: number, tilt: number) {
  [x, z] = [
    x * Math.cos(roll) + z * Math.sin(roll),
    z * Math.cos(roll) - x * Math.sin(roll),
  ];
  [x, y] = [
    x * Math.cos(yaw) - y * Math.sin(yaw),
    x * Math.sin(yaw) + y * Math.cos(yaw),
  ];
  [y, z] = [
    y * Math.cos(tilt) - z * Math.sin(tilt),
    y * Math.sin(tilt) + z * Math.cos(tilt),
  ];
  return [x, y, z];
}
function drawSheet(
  ctx: CanvasRenderingContext2D,
  tex: HTMLImageElement,
  cx: number,
  cy: number,
  scale: number,
  f: number,
  roll: number,
  yaw: number,
  tilt: number,
) {
  const P: Record<string, number[]> = {};
  for (const k in V) {
    const [x, y, z] = rotate(vertex(k, f), roll, yaw, tilt);
    P[k] = [cx + x * scale, cy + y * scale, z];
  }
  const faces = F.map((n, i) => ({
    n,
    i,
    z: (P[n[0]][2] + P[n[1]][2] + P[n[2]][2]) / 3 + (i > 3 ? f * 4 : 0),
  })).sort((a, b) => a.z - b.z);
  for (const { n } of faces) {
    const s = n.map((k) => V[k][0]),
      d = n.map((k) => P[k]);
    const area = (p: number[][]) =>
      (p[1][0] - p[0][0]) * (p[2][1] - p[0][1]) -
      (p[2][0] - p[0][0]) * (p[1][1] - p[0][1]);
    const front = area(d) * area(s) > 0;
    ctx.save();
    ctx.beginPath();
    d.forEach((p, j) => (j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
    ctx.closePath();
    ctx.fillStyle = front ? "#fff" : "#cfcfcf";
    ctx.fill();
    ctx.clip();
    if (front && tex.naturalWidth) {
      const den = area(s),
        u = [s[1][0] - s[0][0], s[2][0] - s[0][0]],
        v = [s[1][1] - s[0][1], s[2][1] - s[0][1]];
      const m = (i: number) => {
        const e = d[1][i] - d[0][i],
          g = d[2][i] - d[0][i];
        return [(e * v[1] - g * v[0]) / den, (g * u[0] - e * u[1]) / den];
      };
      const [a, c] = m(0),
        [b, e] = m(1);
      ctx.transform(
        a,
        b,
        c,
        e,
        d[0][0] - a * s[0][0] - c * s[0][1],
        d[0][1] - b * s[0][0] - e * s[0][1],
      );
      ctx.drawImage(tex, -170, -170, 340, 340);
    }
    ctx.restore();
    /* soft shading shows the folds */
    const q = d,
      e1 = [0, 1, 2].map((i) => q[1][i] - q[0][i]),
      e2 = [0, 1, 2].map((i) => q[2][i] - q[0][i]);
    const nz = Math.abs(e1[0] * e2[1] - e1[1] * e2[0]),
      len =
        Math.hypot(
          e1[1] * e2[2] - e1[2] * e2[1],
          e1[2] * e2[0] - e1[0] * e2[2],
          nz,
        ) || 1;
    ctx.beginPath();
    d.forEach((p, j) => (j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
    ctx.closePath();
    ctx.fillStyle = `rgba(0,0,0,${(0.06 + (1 - nz / len) * 0.5) * f})`;
    ctx.fill();
  }
}

export function createPlane(face: HTMLElement) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  if (!context) return null;
  const ctx = context;
  canvas.className = "paper-plane";
  canvas.setAttribute("aria-hidden", "true");
  canvas.hidden = true;
  document.body.append(canvas);

  const texture = face.querySelector("svg")!.cloneNode(true) as SVGSVGElement;
  texture.setAttribute("width", "340");
  texture.setAttribute("height", "286");
  const tex = new Image();
  tex.src =
    "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent(new XMLSerializer().serializeToString(texture));

  let W = 0,
    H = 0;
  let mouse: { x: number; y: number } | null = null;
  const pos = { x: innerWidth * 0.75, y: innerHeight * 0.5 };
  let heading = -Math.PI / 2,
    bank = 0,
    spin = 0;
  let trail: [number, number][] = [];
  function move(event: PointerEvent) {
    mouse =
      event.pointerType === "touch"
        ? null
        : { x: event.clientX, y: event.clientY };
  }
  function roll(event: PointerEvent) {
    move(event);
    if (!canvas.hidden) spin = Math.PI * 2;
  }
  window.addEventListener("pointermove", move);
  window.addEventListener("pointerdown", roll);
  function follow(time: number) {
    /* no mouse yet, or a phone: glide along the right side as the page scrolls */
    const to = mouse
      ? { x: Math.min(W - 32, mouse.x + 46), y: Math.min(H - 32, mouse.y + 34) }
      : {
          x: W * 0.82 + Math.sin(scrollY / 260) * W * 0.1,
          y: H * 0.6 + Math.cos(scrollY / 340) * H * 0.2,
        };
    const dx = (to.x - pos.x) * 0.09,
      dy = (to.y - pos.y) * 0.09,
      v = Math.hypot(dx, dy);
    pos.x += dx;
    pos.y += dy;
    const want =
      v > 0.6
        ? Math.atan2(dy, dx)
        : -Math.PI * 0.72; /* rest: nose toward the pointer */
    const turn = Math.atan2(Math.sin(want - heading), Math.cos(want - heading));
    heading += turn * 0.14;
    bank += (Math.max(-1, Math.min(1, turn * 1.6)) - bank) * 0.1;
    spin *= 0.92;
    return { x: pos.x, y: pos.y + Math.sin(time / 380) * 4, v };
  }

  function draw(time: number, p: number) {
    if (p <= 0.67) {
      canvas.hidden = true;
      trail = [];
      return;
    }
    if (W !== innerWidth || H !== innerHeight) {
      W = innerWidth;
      H = innerHeight;
      const ratio = Math.min(devicePixelRatio || 1, 2);
      canvas.width = W * ratio;
      canvas.height = H * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    }
    canvas.hidden = false;
    ctx.clearRect(0, 0, W, H);
    const fold = clamp((p - 0.68) / 0.18),
      fly = ease(clamp((p - 0.82) / 0.17));
    const box = face.getBoundingClientRect(),
      f = follow(time);
    const zoom = box.width / ((340 + 286) * Math.SQRT1_2),
      home = { x: box.left + box.width / 2, y: box.top + box.height / 2 };
    const x = mix(home.x, f.x, fly),
      y = mix(home.y, f.y, fly),
      rad = Math.PI / 180;
    const yaw0 = 45 * rad,
      yaw1 = heading + Math.PI / 2,
      yaw =
        yaw0 + Math.atan2(Math.sin(yaw1 - yaw0), Math.cos(yaw1 - yaw0)) * fly;
    if (fly > 0.95) {
      trail.push([f.x - Math.cos(heading) * 30, f.y - Math.sin(heading) * 30]);
      if (trail.length > 28) trail.shift();
    } else trail = [];
    if (trail.length > 1) {
      ctx.setLineDash([5, 8]);
      ctx.lineWidth = 2;
      ctx.strokeStyle = "#FF9500";
      ctx.beginPath();
      trail.forEach((t, i) => (i ? ctx.lineTo(...t) : ctx.moveTo(...t)));
      ctx.stroke();
      ctx.setLineDash([]);
    }
    drawSheet(
      ctx,
      tex,
      x,
      y,
      mix(zoom, W < 800 ? 0.17 : 0.26, fly),
      fold,
      (bank * 0.9 + 0.55 + spin) * fly,
      yaw,
      58 * rad * (1 - fly * 0.75),
    );
  }

  return {
    draw,
    dispose() {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", roll);
      canvas.remove();
    },
  };
}
