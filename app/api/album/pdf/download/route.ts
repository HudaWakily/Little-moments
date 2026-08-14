import { NextResponse } from "next/server";
import { getTemporaryPdf } from "@/src/lib/album-pdf";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const token = searchParams.get("token");

  console.log("[album-pdf:download-route] request received", {
    token,
    url: request.url,
  });

  if (!token) {
    console.warn("[album-pdf:download-route] missing token");

    return NextResponse.json(
      { error: "Token de download inválido." },
      { status: 400 },
    );
  }

  const stored = getTemporaryPdf(token);

  if (!stored) {
    console.warn("[album-pdf:download-route] pdf not found", { token });

    return NextResponse.json(
      { error: "PDF expirado ou não encontrado." },
      { status: 404 },
    );
  }

  console.log("[album-pdf:download-route] sending pdf", {
    token,
    filename: stored.filename,
    bytes: stored.buffer.length,
  });

  return new NextResponse(new Uint8Array(stored.buffer), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${stored.filename}"`,
      "Cache-Control": "no-store",
    },
  });
}
