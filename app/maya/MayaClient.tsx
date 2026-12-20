"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { loadLocalPhoto, saveLocalPhoto } from "./photoStore";

interface Phrase {
  text: string;
  lang: string; // language name in English
  langNe: string; // language name in Nepali
  roman?: string; // pronunciation for non-Latin scripts
  weight?: number; // relative sampling weight (defaults to 1)
}

const EN_MEANING = "I love you";
const NE_MEANING = "म तिमीलाई माया गर्छु";

const WORDS: Phrase[] = [
  { text: "I love you", lang: "English", langNe: "अंग्रेजी", weight: 6 },
  { text: "म तिमीलाई माया गर्छु", lang: "Nepali", langNe: "नेपाली", roman: "ma timilai maya garchu", weight: 6 },
  { text: "मैं तुमसे प्यार करती हूँ", lang: "Hindi", langNe: "हिन्दी", roman: "main tumse pyaar karti hoon" },
  { text: "আমি তোমাকে ভালোবাসি", lang: "Bengali", langNe: "बंगाली", roman: "ami tomake bhalobashi" },
  { text: "Je t'aime", lang: "French", langNe: "फ्रेन्च" },
  { text: "Te amo", lang: "Spanish", langNe: "स्पेनिस" },
  { text: "Ti amo", lang: "Italian", langNe: "इटालियन" },
  { text: "Ich liebe dich", lang: "German", langNe: "जर्मन" },
  { text: "사랑해", lang: "Korean", langNe: "कोरियाली", roman: "saranghae" },
  { text: "愛してる", lang: "Japanese", langNe: "जापानी", roman: "aishiteru" },
  { text: "Seni seviyorum", lang: "Turkish", langNe: "टर्किस" },
  { text: "Eu te amo", lang: "Portuguese", langNe: "पोर्तुगाली" },
  { text: "Я тебя люблю", lang: "Russian", langNe: "रुसी", roman: "ya tebya lyublyu" },
];

const TOTAL_WEIGHT = WORDS.reduce((sum, w) => sum + (w.weight ?? 1), 0);

function pickPhraseIndex(): number {
  let r = Math.random() * TOTAL_WEIGHT;
  for (let i = 0; i < WORDS.length; i++) {
    r -= WORDS[i].weight ?? 1;
    if (r <= 0) return i;
  }
  return 0;
}

const FONT_PX = 6; // text size: smaller = more detail (and slower)
const LINE = 7; // distance between rows
const HOVER = 60; // radius of the colour brush, in pixels
const FONT = `600 ${FONT_PX}px serif`; // used for both measuring and drawing

// Crop of the source photo (fractions of its height). Keeps the full width.
// Use CROP_Y = 0 and CROP_H = 1 for the whole image.
const CROP_Y = 0;
const CROP_H = 1;

const BG = 0.05; // luminance below this counts as background and is skipped
const FLOOR = 0.04; // dimmest allowed text after equalisation
const GAMMA = 1.4; // above 1 = more contrast, below 1 = brighter

interface WordItem {
  text: string; // a single character (grapheme)
  x: number;
  y: number;
  w: number;
  r: number;
  g: number;
  b: number;
  lum: number;
  seed: number;
  pid: number; // id of the phrase instance this character belongs to
  phrase: number; // index into WORDS
}

export default function MayaClient({
  allowUpload = false,
}: {
  allowUpload?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const srcCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const tipRef = useRef<HTMLDivElement | null>(null);
  const wordsRef = useRef<WordItem[]>([]);
  const sizeRef = useRef({ w: 0, h: 0 });
  const mouseRef = useRef({ x: -999, y: -999 });
  const hotPidRef = useRef(-1);
  const [hasPhoto, setHasPhoto] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saveStatus, setSaveStatus] = useState<string>("");
  const [tipPhrase, setTipPhrase] = useState<number>(-1);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    srcCanvasRef.current = document.createElement("canvas");

    let rafId = 0;
    const draw = (t: number) => {
      const { w: W, h: H } = sizeRef.current;
      if (W > 0 && H > 0) {
        ctx.fillStyle = "#050307";
        ctx.fillRect(0, 0, W, H);
        ctx.font = FONT;
        ctx.textBaseline = "middle";

        const mouse = mouseRef.current;
        const hot = hotPidRef.current;
        for (const wd of wordsRef.current) {
          const isHot = wd.pid === hot;
          const dx = wd.x + wd.w / 2 - mouse.x;
          const dy = wd.y - mouse.y;
          const near = isHot
            ? 1
            : Math.exp(-(dx * dx + dy * dy) / (HOVER * HOVER));
          const grey = Math.round(255 * Math.pow(wd.lum, GAMMA));
          let r = Math.round(grey + (wd.r - grey) * near);
          let g = Math.round(grey + (wd.g - grey) * near);
          let b = Math.round(grey + (wd.b - grey) * near);
          if (isHot) {
            // brighten the hovered phrase so it stands out
            r = Math.min(255, r + 70);
            g = Math.min(255, g + 70);
            b = Math.min(255, b + 70);
          }
          const lift = near * 6 * Math.sin(t / 400 + wd.seed);

          ctx.fillStyle = `rgb(${r},${g},${b})`;
          ctx.fillText(wd.text, wd.x, wd.y - lift);
        }
      }
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    let lastPid = -1;

    const hideTip = () => {
      hotPidRef.current = -1;
      if (lastPid !== -1) {
        lastPid = -1;
        setTipPhrase(-1);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = cv.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      mouseRef.current.x = mx;
      mouseRef.current.y = my;

      // find the character under (or very near) the cursor
      let best: WordItem | null = null;
      let bestD = 6 * 6;
      for (const wd of wordsRef.current) {
        if (Math.abs(wd.y - my) > LINE) continue;
        const cx = wd.x + wd.w / 2;
        const dx = cx - mx;
        const dy = wd.y - my;
        const d = dx * dx + dy * dy;
        if (d < bestD) {
          bestD = d;
          best = wd;
        }
      }

      if (!best) {
        hideTip();
        return;
      }

      hotPidRef.current = best.pid;
      if (best.pid !== lastPid) {
        lastPid = best.pid;
        setTipPhrase(best.phrase);
      }

      // position the tooltip next to the cursor, flipped near screen edges
      const tip = tipRef.current;
      if (tip) {
        const tw = tip.offsetWidth || 240;
        const th = tip.offsetHeight || 120;
        let left = e.clientX + 18;
        let top = e.clientY + 18;
        if (left + tw > window.innerWidth - 8) left = e.clientX - tw - 18;
        if (top + th > window.innerHeight - 8) top = e.clientY - th - 18;
        tip.style.left = `${Math.max(8, left)}px`;
        tip.style.top = `${Math.max(8, top)}px`;
      }
    };

    const handleMouseLeave = () => {
      mouseRef.current.x = -999;
      mouseRef.current.y = -999;
      hideTip();
    };

    cv.addEventListener("mousemove", handleMouseMove);
    cv.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      cancelAnimationFrame(rafId);
      cv.removeEventListener("mousemove", handleMouseMove);
      cv.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  const layout = (img: HTMLImageElement) => {
    const cv = canvasRef.current;
    const src = srcCanvasRef.current;
    if (!cv || !src) return;

    const ctx = cv.getContext("2d");
    const sx = src.getContext("2d", { willReadFrequently: true });
    if (!ctx || !sx) return;

    // crop the source (full photo by default)
    const sw = img.width;
    const sy = img.height * CROP_Y;
    const sh = img.height * CROP_H;

    const H = Math.min(window.innerHeight - 20, 1000);
    const W = Math.round((H * sw) / sh);
    cv.width = W;
    cv.height = H;
    src.width = W;
    src.height = H;
    sizeRef.current = { w: W, h: H };

    sx.drawImage(img, 0, sy, sw, sh, 0, 0, W, H);
    const pixels = sx.getImageData(0, 0, W, H).data;

    ctx.font = FONT;
    ctx.textBaseline = "middle";

    // average a 5x5 patch so one noisy pixel doesn't decide a character
    const sample = (cx: number, cy: number): [number, number, number] => {
      let r = 0,
        g = 0,
        b = 0,
        n = 0;
      for (let oy = -2; oy <= 2; oy++) {
        for (let ox = -2; ox <= 2; ox++) {
          const px = Math.min(W - 1, Math.max(0, cx + ox));
          const py = Math.min(H - 1, Math.max(0, cy + oy));
          const i = (py * W + px) * 4;
          r += pixels[i];
          g += pixels[i + 1];
          b += pixels[i + 2];
          n++;
        }
      }
      return [r / n, g / n, b / n];
    };

    // lay the text out as a continuous stream, one grapheme at a time
    const seg = new Intl.Segmenter(undefined, { granularity: "grapheme" });
    const next: WordItem[] = [];
    let pidCounter = 0;

    for (let y = LINE / 2; y < H; y += LINE) {
      let x = 0;
      while (x < W) {
        const phraseIdx = pickPhraseIndex();
        const pid = pidCounter++;
        const phrase = WORDS[phraseIdx].text + "  ";
        for (const { segment } of seg.segment(phrase)) {
          if (x >= W) break;
          const w = ctx.measureText(segment).width;
          if (segment.trim() !== "") {
            const [r, g, b] = sample(Math.round(x + w / 2), Math.round(y));
            const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
            next.push({
              text: segment,
              x,
              y,
              w,
              r,
              g,
              b,
              lum,
              seed: Math.random() * 10,
              pid,
              phrase: phraseIdx,
            });
          }
          x += w;
        }
      }
    }

    // 1) background = nearly black pixels, dropped entirely
    const fg = next.filter((n) => n.lum > BG);

    // 2) histogram equalisation over the foreground only
    const sorted = fg.map((n) => n.lum).sort((a, b) => a - b);
    const rank = (v: number) => {
      let lo = 0,
        hi = sorted.length;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (sorted[mid] < v) lo = mid + 1;
        else hi = mid;
      }
      return lo / sorted.length;
    };
    // blend equalised rank with plain brightness so the image keeps real contrast
    const top = sorted[Math.floor(sorted.length * 0.99)] || 1;
    for (const n of fg) {
      const lin = Math.min(1, n.lum / top);
      n.lum = FLOOR + (1 - FLOOR) * (0.4 * rank(n.lum) + 0.6 * lin);
    }

    wordsRef.current = fg;
    setHasPhoto(true);
  };

  const loadSavedPhoto = async (isCancelled?: () => boolean) => {
    try {
      let blob: Blob | null = null;
      try {
        blob = await loadLocalPhoto();
      } catch {
        // IndexedDB unavailable
      }
      if (!blob) {
        const res = await fetch("/maya/portrait.jpeg", {
          cache: "no-store",
        });
        if (!res.ok || isCancelled?.()) return;
        blob = await res.blob();
      }
      if (!blob || isCancelled?.()) return;
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = () => {
        if (!isCancelled?.()) layout(img);
        URL.revokeObjectURL(url);
      };
      img.src = url;
    } finally {
      if (!isCancelled?.()) setLoading(false);
    }
  };

  useEffect(() => {
    let cancelled = false;
    const isCancelled = () => cancelled;
    loadSavedPhoto(isCancelled);

    let channel: BroadcastChannel | null = null;
    try {
      channel = new BroadcastChannel("maya-photo");
      channel.onmessage = (event) => {
        if (event.data === "updated") {
          loadSavedPhoto(isCancelled);
        }
      };
    } catch {
      // BroadcastChannel not supported
    }

    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        loadSavedPhoto(isCancelled);
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      cancelled = true;
      channel?.close();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      layout(img);
      URL.revokeObjectURL(url);
    };
    img.src = url;

    setSaveStatus("Saving...");
    try {
      await saveLocalPhoto(file);
      setSaveStatus("Saved");
      try {
        const channel = new BroadcastChannel("maya-photo");
        channel.postMessage("updated");
        channel.close();
      } catch {
        // BroadcastChannel not supported
      }
    } catch {
      setSaveStatus("Save failed");
    }
  };

  const tip = tipPhrase >= 0 ? WORDS[tipPhrase] : null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        background: "#050307",
        color: "#f6e6ee",
        fontFamily: "system-ui, sans-serif",
        overflow: "auto",
        zIndex: 9999,
      }}
    >
      {allowUpload && (
        <div
          style={{
            position: "fixed",
            left: "12px",
            top: "12px",
            display: "flex",
            gap: "8px",
            alignItems: "center",
            zIndex: 2,
          }}
        >
          <label
            style={{
              background: "#24121d",
              color: "#ffd6ea",
              border: "1px solid #6b3657",
              borderRadius: "8px",
              padding: "7px 12px",
              fontSize: "13px",
              cursor: "pointer",
            }}
          >
            📷 Choose a photo
            <input
              type="file"
              accept="image/*"
              hidden
              onChange={handleFileChange}
            />
          </label>
          {saveStatus && (
            <span style={{ fontSize: "12px", opacity: 0.75 }}>{saveStatus}</span>
          )}
        </div>
      )}

      {!hasPhoto && !loading && (
        <div
          style={{
            position: "fixed",
            left: 0,
            right: 0,
            top: "45%",
            textAlign: "center",
            opacity: 0.7,
            pointerEvents: "none",
          }}
        >
          {allowUpload
            ? "Choose a photo (a face, close up, on a plain background works best)"
            : "No photo uploaded yet"}
        </div>
      )}

      <canvas
        ref={canvasRef}
        style={{
          display: "block",
          margin: "0 auto",
          cursor: "crosshair",
        }}
      />

      {/* hover tooltip */}
      <div
        ref={tipRef}
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          zIndex: 10000,
          pointerEvents: "none",
          display: tip ? "block" : "none",
          minWidth: "210px",
          maxWidth: "280px",
          background: "rgba(26, 13, 22, 0.96)",
          border: "1px solid #6b3657",
          borderRadius: "10px",
          padding: "10px 14px",
          boxShadow: "0 8px 24px rgba(0,0,0,0.5)",
          color: "#f6e6ee",
          fontSize: "13px",
          lineHeight: 1.45,
        }}
      >
        {tip && (
          <>
            <div style={{ fontSize: "18px", color: "#ffd6ea", marginBottom: "2px" }}>
              {tip.text}
            </div>
            {tip.roman && (
              <div style={{ opacity: 0.65, fontStyle: "italic", marginBottom: "4px" }}>
                {tip.roman}
              </div>
            )}
            <div style={{ marginBottom: "6px", opacity: 0.85 }}>
              {tip.lang} · {tip.langNe}
            </div>
            <div style={{ borderTop: "1px solid #3a2231", paddingTop: "6px" }}>
              <div>
                <span style={{ opacity: 0.55 }}>English: </span>
                {EN_MEANING}
              </div>
              <div>
                <span style={{ opacity: 0.55 }}>नेपाली: </span>
                {NE_MEANING}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}