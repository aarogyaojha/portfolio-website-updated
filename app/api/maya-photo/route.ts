import { NextResponse } from "next/server";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export const dynamic = "force-dynamic";

const DIR = path.join(process.cwd(), "public", "maya");
const BIN_PATH = path.join(DIR, "portrait.bin");
const META_PATH = path.join(DIR, "portrait.json");
const MAX_BYTES = 20 * 1024 * 1024; // 20 MB

export async function GET() {
  try {
    const [buf, metaRaw] = await Promise.all([
      readFile(BIN_PATH),
      readFile(META_PATH, "utf8").catch(() => '{"contentType":"image/png"}'),
    ]);
    const meta = JSON.parse(metaRaw) as { contentType?: string };
    return new NextResponse(buf, {
      status: 200,
      headers: {
        "Content-Type": meta.contentType || "image/png",
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return NextResponse.json({ error: "No photo uploaded yet" }, { status: 404 });
  }
}

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("file");

    if (!(file instanceof File) || file.size === 0) {
      return NextResponse.json({ error: "No image file provided" }, { status: 400 });
    }
    if (!file.type.startsWith("image/")) {
      return NextResponse.json({ error: "File must be an image" }, { status: 400 });
    }
    if (file.size > MAX_BYTES) {
      return NextResponse.json({ error: "Image is too large (max 20 MB)" }, { status: 413 });
    }

    const buf = Buffer.from(await file.arrayBuffer());
    await mkdir(DIR, { recursive: true });
    await Promise.all([
      writeFile(BIN_PATH, buf),
      writeFile(META_PATH, JSON.stringify({ contentType: file.type })),
    ]);

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Failed to save photo" }, { status: 500 });
  }
}
