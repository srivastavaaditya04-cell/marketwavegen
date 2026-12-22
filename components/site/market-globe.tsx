"use client";

import { useEffect, useRef, useState } from "react";

// Earth map made from NASA's public "Black Marble 2016" night image.
// Channels: red = land, green = city lights, blue = terrain shade.

const DEG = Math.PI / 180;
const RADIUS = 0.82; // globe radius as a share of half the canvas
const SPIN = 5 * DEG; // radians per second
const LEG = 2.6; // seconds a line needs to reach the next market
const HOLD = 0.9; // seconds it rests there

// Decorative points on the map: [latitude, longitude]
const POINTS: [number, number][] = [
    [40.7, -74], [51.5, -0.1], [18.5, 73.9], [1.35, 103.8], [-33.9, 151.2], [35.7, 139.7],
    [37.8, -122.4], [-23.5, -46.6], [50.1, 8.7], [25.2, 55.3], [-26.2, 28], [19.4, -99.1],
    [43.7, -79.4], [6.5, 3.4],
];
// Each line hops from point to point, then starts again
const ROUTES = [
    [0, 1, 9, 2, 3, 4], [6, 0, 8, 10], [7, 0, 12, 1, 13], [5, 3, 2, 8, 0], [11, 6, 5, 4], [1, 7, 10, 9, 5],
    [12, 8, 2], [13, 9, 1, 11], [8, 7, 6], [2, 10, 13, 0],
];

const VERT = `#version 300 es
in vec2 p; out vec2 v; void main(){ v=p; gl_Position=vec4(p,0.,1.); }`;

const FRAG = `#version 300 es
precision highp float;
in vec2 v; out vec4 o;
uniform sampler2D map; uniform float lon, tilt, px, day;
const float R=${RADIUS}, PI=3.14159265;
void main(){
  vec2 q=v/R; float d=length(q);
  // glow of the air around the planet
  float air=exp(-max(d-1.,0.)*13.)*.62*smoothstep(1./R,1.05,d);
  air*=.65+.35*dot(normalize(q+1e-5),normalize(vec2(.6,.8)));
  vec4 outer=mix(vec4(vec3(.16,.5,1.)*air,air*.8),vec4(vec3(.3,.62,1.)*air*.75,air*.75),day);
  vec2 c=d>.9995?q/d*.9995:q;
  float z=sqrt(1.-dot(c,c));
  vec3 n=vec3(c,z);
  float s=sin(tilt), k=cos(tilt);
  vec3 w=vec3(n.x, n.y*k+n.z*s, n.z*k-n.y*s);
  vec2 uv=vec2((atan(w.x,w.z)+lon)/(2.*PI)+.5, .5-asin(clamp(w.y,-1.,1.))/PI);
  vec2 dx=dFdx(uv), dy=dFdy(uv); dx.x-=round(dx.x); dy.x-=round(dy.x);
  vec3 m=textureGrad(map,uv,dx,dy).rgb;
  vec3 near=textureGrad(map,uv,dx*4.,dy*4.).rgb;
  vec3 far=textureGrad(map,uv,dx*14.,dy*14.).rgb;
  float light=.5+.5*dot(n,normalize(vec3(.45,.55,.7)));
  float rim=pow(1.-z,2.6);
  vec3 sea=mix(vec3(.008,.022,.07),vec3(.02,.085,.24),light*light);
  vec3 ground=mix(vec3(.035,.05,.12),vec3(.2,.27,.46),m.b)*(.45+.95*light);
  vec3 col=mix(sea,ground,m.r);
  float coast=near.r*(1.-near.r)*4.;
  col+=vec3(.1,.48,.85)*coast*coast*.26*(.4+.6*light);
  col+=vec3(1.,.8,.46)*m.g*2.6+vec3(1.,.66,.28)*near.g*1.5+vec3(1.,.5,.2)*far.g*.8;
  vec3 h=normalize(vec3(.45,.55,.7)+vec3(0.,0.,1.));
  col+=vec3(.25,.5,.9)*pow(max(dot(n,h),0.),26.)*.2*(1.-m.r);
  col=mix(col,vec3(.2,.58,1.),clamp(rim*(.35+.75*light),0.,.92));
  // daylight version for the light theme
  vec3 dSea=mix(vec3(.03,.25,.68),vec3(.3,.68,1.),light*light);
  vec3 dGround=mix(vec3(.62,.75,.9),vec3(.99,.995,1.),clamp(m.b*1.1+.25,0.,1.))*(.62+.42*light);
  vec3 sun=mix(dSea,dGround,m.r);
  sun=mix(sun,vec3(.02,.27,.75),coast*coast*.22);
  sun=mix(sun,vec3(.93,.4,.03),clamp(m.g*1.3+near.g*.75+far.g*.2,0.,.92));
  sun+=vec3(.5,.6,.7)*pow(max(dot(n,h),0.),22.)*.3*(1.-m.r);
  sun=mix(sun,vec3(.72,.88,1.),clamp(rim*(.25+.6*light),0.,.85));
  col=mix(col,sun,day);
  o=mix(vec4(col,1.),outer,smoothstep(1.-px,1.+px,d));
}`;

type Vec = [number, number, number];
const toVec = ([lat, lon]: [number, number]): Vec => [
    Math.cos(lat * DEG) * Math.sin(lon * DEG), Math.sin(lat * DEG), Math.cos(lat * DEG) * Math.cos(lon * DEG),
];
const VECS = POINTS.map(toVec);

/** Point on the raised path between two places, t from 0 to 1. */
function along(a: Vec, b: Vec, t: number): Vec {
    const angle = Math.acos(Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])));
    const p = Math.sin((1 - t) * angle) / Math.sin(angle);
    const q = Math.sin(t * angle) / Math.sin(angle);
    const up = 1 + Math.sin(Math.PI * t) * Math.min(0.28, angle * 0.16);
    return [(a[0] * p + b[0] * q) * up, (a[1] * p + b[1] * q) * up, (a[2] * p + b[2] * q) * up];
}

const NIGHT = { core: "255,250,190", spot: "239,239,57", ring: "#efef39", line: "#33b5ff", tip: "#d8f3ff", head: "#fff" };
const DAY = { core: "255,255,255", spot: "255,122,0", ring: "#e86a00", line: "#0158e6", tip: "#0036a8", head: "#0036a8" };

const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2);

function startGlobe(box: HTMLElement, earth: HTMLCanvasElement, lines: HTMLCanvasElement, onReady: () => void) {
    const gl = earth.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false });
    const ctx = lines.getContext("2d");
    if (!gl || !ctx) return () => {};

    const program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
        const shader = gl.createShader(type);
        if (!shader) return () => {};
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return () => {};
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const slot = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(slot);
    gl.vertexAttribPointer(slot, 2, gl.FLOAT, false, 0, 0);
    const uLon = gl.getUniformLocation(program, "lon");
    const uTilt = gl.getUniformLocation(program, "tilt");
    const uPx = gl.getUniformLocation(program, "px");
    const uDay = gl.getUniformLocation(program, "day");
    let ink = NIGHT;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lon = -38 * DEG, tilt = 22 * DEG, speed = SPIN, clock = 0, last = 0;
    let frame = 0, size = 0, visible = false, loaded = false, loading = false, closed = false;
    let grab: { x: number; y: number; at: number } | null = null;

    const project = (v: Vec) => {
        const s = Math.sin(lon), c = Math.cos(lon), ts = Math.sin(tilt), tc = Math.cos(tilt);
        const x = v[0] * c - v[2] * s, z = v[0] * s + v[2] * c;
        const y = v[1] * tc - z * ts, depth = v[1] * ts + z * tc;
        const r = (size / 2) * RADIUS;
        return { x: size / 2 + x * r, y: size / 2 - y * r, seen: depth > 0 || x * x + y * y > 1, depth };
    };

    const dot = (v: Vec, glow: number, ring: number) => {
        const p = project(v);
        if (p.depth < 0.06) return;
        const unit = size / 520, fade = Math.min(1, p.depth * 4);
        ctx.globalAlpha = fade;
        const r = (3.5 + glow * 9) * unit;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
        g.addColorStop(0, `rgba(${ink.core},1)`);
        g.addColorStop(0.25, `rgba(${ink.spot},.75)`);
        g.addColorStop(1, `rgba(${ink.spot},0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, 7);
        ctx.fill();
        if (ring > 0 && ring < 1) {
            ctx.globalAlpha = fade * (1 - ring);
            ctx.strokeStyle = ink.ring;
            ctx.lineWidth = 1.5 * unit;
            ctx.beginPath();
            ctx.arc(p.x, p.y, (4 + ring * 26) * unit, 0, 7);
            ctx.stroke();
        }
    };

    const path = (a: Vec, b: Vec, from: number, to: number) => {
        const steps = 56, unit = size / 520;
        let prev = project(along(a, b, from));
        for (let i = 1; i <= steps; i++) {
            const next = project(along(a, b, from + ((to - from) * i) / steps));
            if (prev.seen && next.seen) {
                const f = i / steps;
                ctx.globalAlpha = 0.3 + 0.7 * f * f;
                ctx.strokeStyle = f > 0.75 ? ink.tip : ink.line;
                ctx.lineWidth = (0.9 + 1.5 * f) * unit;
                ctx.beginPath();
                ctx.moveTo(prev.x, prev.y);
                ctx.lineTo(next.x, next.y);
                ctx.stroke();
            }
            prev = next;
        }
    };

    const draw = () => {
        gl.viewport(0, 0, size, size);
        const light = document.documentElement.dataset.theme === "light";
        ink = light ? DAY : NIGHT;
        gl.uniform1f(uDay, light ? 1 : 0);
        gl.uniform1f(uLon, lon);
        gl.uniform1f(uTilt, tilt);
        gl.uniform1f(uPx, 2 / (size * RADIUS));
        gl.drawArrays(gl.TRIANGLES, 0, 3);

        ctx.clearRect(0, 0, size, size);
        ctx.lineCap = "round";
        const glow = new Array(VECS.length).fill(0), ring = new Array(VECS.length).fill(0);
        ROUTES.forEach((route, n) => {
            const time = clock + n * 1.37 + 1.6, leg = Math.floor(time / (LEG + HOLD));
            const t = time - leg * (LEG + HOLD);
            const a = route[leg % route.length], b = route[(leg + 1) % route.length];
            const head = ease(Math.min(1, t / LEG));
            const tail = t < LEG ? 0 : ease((t - LEG) / HOLD);
            path(VECS[a], VECS[b], tail, head);
            if (t < LEG) {
                glow[a] = Math.max(glow[a], 1 - t / LEG);
                const p = project(along(VECS[a], VECS[b], head));
                if (p.seen) {
                    ctx.globalAlpha = 1;
                    ctx.fillStyle = ink.head;
                    ctx.shadowColor = "#33b5ff";
                    ctx.shadowBlur = size / 50;
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, size / 210, 0, 7);
                    ctx.fill();
                    ctx.shadowBlur = 0;
                }
            } else {
                glow[b] = 1;
                ring[b] = Math.max(ring[b], (t - LEG) / HOLD);
            }
        });
        VECS.forEach((v, i) => dot(v, glow[i], ring[i]));
        ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
        frame = 0;
        if (closed || !loaded || !visible || document.hidden) return;
        const dt = Math.min(0.05, (now - last) / 1000 || 0);
        last = now;
        if (!still.matches) clock += dt;
        if (!grab) {
            speed += ((still.matches ? 0 : SPIN) - speed) * Math.min(1, dt * 1.8);
            lon += speed * dt;
            tilt += (22 * DEG - tilt) * Math.min(1, dt * 0.8);
        }
        draw();
        if (!still.matches || grab || Math.abs(speed) > 0.002 || Math.abs(tilt - 22 * DEG) > 0.002) frame = requestAnimationFrame(tick);
    };
    const wake = () => {
        if (!frame && !closed) {
            last = performance.now();
            frame = requestAnimationFrame(tick);
        }
    };

    const load = () => {
        if (loading) return;
        loading = true;
        const image = new window.Image();
        image.onload = () => {
            if (closed) return;
            gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
            gl.generateMipmap(gl.TEXTURE_2D);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
            loaded = true;
            draw();
            onReady();
            wake();
        };
        image.src = size > 800 ? "/images/globe/earth-lg.webp" : "/images/globe/earth-sm.webp";
    };

    const resize = new ResizeObserver(() => {
        const next = Math.round(box.clientWidth * Math.min(2, window.devicePixelRatio || 1));
        if (!next || next === size) return;
        size = earth.width = earth.height = lines.width = lines.height = next;
        if (loaded) draw();
    });
    resize.observe(box);
    const watch = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible) {
            load();
            wake();
        }
    }, { rootMargin: "300px" });
    watch.observe(box);
    const theme = new MutationObserver(() => loaded && draw());
    theme.observe(document.documentElement, { attributeFilter: ["data-theme"] });

    const down = (e: PointerEvent) => {
        if (e.button !== 0) return;
        grab = { x: e.clientX, y: e.clientY, at: e.timeStamp };
        speed = 0;
        lines.setPointerCapture(e.pointerId);
        wake();
    };
    const move = (e: PointerEvent) => {
        if (!grab) return;
        const reach = (box.clientWidth / 2) * RADIUS;
        const turn = -(e.clientX - grab.x) / reach;
        lon += turn;
        tilt = Math.min(60 * DEG, Math.max(-50 * DEG, tilt + (e.clientY - grab.y) / reach));
        speed = Math.min(3, Math.max(-3, turn / Math.max(0.008, (e.timeStamp - grab.at) / 1000)));
        grab = { x: e.clientX, y: e.clientY, at: e.timeStamp };
    };
    const up = () => {
        grab = null;
        wake();
    };
    const lost = (e: Event) => {
        e.preventDefault();
        loaded = false;
    };
    lines.addEventListener("pointerdown", down);
    lines.addEventListener("pointermove", move);
    lines.addEventListener("pointerup", up);
    lines.addEventListener("pointercancel", up);
    earth.addEventListener("webglcontextlost", lost);
    document.addEventListener("visibilitychange", wake);

    return () => {
        closed = true;
        cancelAnimationFrame(frame);
        resize.disconnect();
        watch.disconnect();
        theme.disconnect();
        lines.removeEventListener("pointerdown", down);
        lines.removeEventListener("pointermove", move);
        lines.removeEventListener("pointerup", up);
        lines.removeEventListener("pointercancel", up);
        earth.removeEventListener("webglcontextlost", lost);
        document.removeEventListener("visibilitychange", wake);
    };
}

/** Live Earth with campaign lines moving from market to market. Decorative, so hidden from screen readers. */
export function MarketGlobe({ className }: { className?: string }) {
    const box = useRef<HTMLDivElement>(null);
    const earth = useRef<HTMLCanvasElement>(null);
    const lines = useRef<HTMLCanvasElement>(null);
    const [ready, setReady] = useState(false);

    useEffect(() => {
        if (box.current && earth.current && lines.current) {
            return startGlobe(box.current, earth.current, lines.current, () => setReady(true));
        }
    }, []);

    return (
        <div ref={box} aria-hidden="true" className={`relative aspect-square w-full ${className ?? ""}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/globe/poster.webp" alt="" loading="lazy" className={`light-hide absolute inset-0 w-full h-full transition-opacity duration-500 ${ready ? "opacity-0" : ""}`} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/globe/poster-light.webp" alt="" loading="lazy" className={`light-only absolute inset-0 w-full h-full transition-opacity duration-500 ${ready ? "opacity-0" : ""}`} />
            <canvas ref={earth} className={`absolute inset-0 w-full h-full transition-opacity duration-500 ${ready ? "" : "opacity-0"}`} />
            <canvas ref={lines} className="absolute inset-0 w-full h-full touch-pan-y cursor-grab active:cursor-grabbing" />
        </div>
    );
}
