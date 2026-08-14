import fs from "fs";
import path from "path";
import os from "os";
import { PDF_TEMP_TTL_MS } from "@/src/lib/album-pdf/constants";

const TEMP_DIR = path.join(os.tmpdir(), "little-moments-pdf");

interface StoredPdfMeta {
  filename: string;
  albumId: string;
  expiresAt: number;
}

export interface StoredPdf {
  buffer: Buffer;
  filename: string;
  albumId: string;
}

function sanitizeToken(token: string): string | null {
  if (!/^[0-9a-f-]{36}$/i.test(token)) {
    return null;
  }

  return token.toLowerCase();
}

function ensureTempDir(): void {
  if (!fs.existsSync(TEMP_DIR)) {
    fs.mkdirSync(TEMP_DIR, { recursive: true });
    console.log("[album-pdf:store] created temp directory", { tempDir: TEMP_DIR });
  }
}

function getPdfPath(token: string): string {
  return path.join(TEMP_DIR, `${token}.pdf`);
}

function getMetaPath(token: string): string {
  return path.join(TEMP_DIR, `${token}.meta.json`);
}

function deleteEntry(token: string): void {
  for (const filePath of [getPdfPath(token), getMetaPath(token)]) {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      console.log("[album-pdf:store] deleted file", { filePath });
    }
  }
}

function purgeExpiredEntries(): void {
  ensureTempDir();

  const metaFiles = fs
    .readdirSync(TEMP_DIR)
    .filter((fileName) => fileName.endsWith(".meta.json"));
  const now = Date.now();

  for (const metaFileName of metaFiles) {
    const metaFilePath = path.join(TEMP_DIR, metaFileName);

    try {
      const meta = JSON.parse(
        fs.readFileSync(metaFilePath, "utf-8"),
      ) as StoredPdfMeta;

      if (meta.expiresAt <= now) {
        const token = metaFileName.replace(/\.meta\.json$/, "");
        console.log("[album-pdf:store] purging expired entry", {
          token,
          expiresAt: meta.expiresAt,
        });
        deleteEntry(token);
      }
    } catch (error) {
      console.warn("[album-pdf:store] failed to read meta file", {
        metaFilePath,
        error,
      });
      fs.unlinkSync(metaFilePath);
    }
  }
}

export function storeTemporaryPdf(input: {
  token: string;
  buffer: Buffer;
  filename: string;
  albumId: string;
}): void {
  const safeToken = sanitizeToken(input.token);

  console.log("[album-pdf:store] store requested", {
    token: input.token,
    safeToken,
    filename: input.filename,
    albumId: input.albumId,
    bytes: input.buffer.length,
    tempDir: TEMP_DIR,
  });

  if (!safeToken) {
    console.error("[album-pdf:store] rejected invalid token", {
      token: input.token,
    });
    throw new Error("Invalid PDF download token.");
  }

  purgeExpiredEntries();
  ensureTempDir();

  const pdfFilePath = getPdfPath(safeToken);
  const metaFilePath = getMetaPath(safeToken);
  const meta: StoredPdfMeta = {
    filename: input.filename,
    albumId: input.albumId,
    expiresAt: Date.now() + PDF_TEMP_TTL_MS,
  };

  fs.writeFileSync(pdfFilePath, input.buffer);
  fs.writeFileSync(metaFilePath, JSON.stringify(meta));

  const pdfExists = fs.existsSync(pdfFilePath);
  const metaExists = fs.existsSync(metaFilePath);

  console.log("[album-pdf:store] store completed", {
    token: safeToken,
    pdfFilePath,
    metaFilePath,
    pdfExists,
    metaExists,
    writtenBytes: pdfExists ? fs.statSync(pdfFilePath).size : 0,
    expiresAt: meta.expiresAt,
  });

  if (!pdfExists || !metaExists) {
    throw new Error("Failed to persist generated PDF before download.");
  }
}

export function getTemporaryPdf(token: string): StoredPdf | null {
  console.log("[album-pdf:download] lookup requested", {
    token,
    tempDir: TEMP_DIR,
  });

  const safeToken = sanitizeToken(token);

  if (!safeToken) {
    console.warn("[album-pdf:download] invalid token format", { token });
    return null;
  }

  purgeExpiredEntries();
  ensureTempDir();

  const pdfFilePath = getPdfPath(safeToken);
  const metaFilePath = getMetaPath(safeToken);
  const pdfExists = fs.existsSync(pdfFilePath);
  const metaExists = fs.existsSync(metaFilePath);

  console.log("[album-pdf:download] lookup paths", {
    token: safeToken,
    pdfFilePath,
    metaFilePath,
    pdfExists,
    metaExists,
    tempDirEntries: fs.readdirSync(TEMP_DIR),
  });

  if (!pdfExists || !metaExists) {
    console.warn("[album-pdf:download] entry not found", {
      token: safeToken,
    });
    return null;
  }

  let meta: StoredPdfMeta;

  try {
    meta = JSON.parse(
      fs.readFileSync(metaFilePath, "utf-8"),
    ) as StoredPdfMeta;
  } catch (error) {
    console.error("[album-pdf:download] invalid meta file", {
      token: safeToken,
      metaFilePath,
      error,
    });
    deleteEntry(safeToken);
    return null;
  }

  if (meta.expiresAt <= Date.now()) {
    console.warn("[album-pdf:download] entry expired", {
      token: safeToken,
      expiresAt: meta.expiresAt,
      now: Date.now(),
    });
    deleteEntry(safeToken);
    return null;
  }

  const buffer = fs.readFileSync(pdfFilePath);

  console.log("[album-pdf:download] entry loaded", {
    token: safeToken,
    filename: meta.filename,
    albumId: meta.albumId,
    bytes: buffer.length,
  });

  return {
    buffer,
    filename: meta.filename,
    albumId: meta.albumId,
  };
}
