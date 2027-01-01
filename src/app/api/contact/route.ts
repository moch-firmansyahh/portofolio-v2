import { NextRequest, NextResponse } from "next/server";
import { turso } from "@/lib/turso";
import { isResendConfigured, sendContactEmail } from "@/lib/email";

interface RateLimitEntry {
  timestamps: number[];
}

const rateLimitMap = new Map<string, RateLimitEntry>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 menit
const MAX_REQUESTS_PER_WINDOW = 4; // Maksimal 4 pesan per 10 menit per IP
const MAX_RATE_LIMIT_ENTRIES = 1000;
const MAX_PAYLOAD_BYTES = 16384; // 16 KB

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getClientIp(req: NextRequest): string {
  const vercelForwarded = req.headers
    .get("x-vercel-forwarded-for")
    ?.split(",")[0]
    ?.trim();
  if (vercelForwarded) return vercelForwarded;

  const realIp = req.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  const forwardedFor = req.headers
    .get("x-forwarded-for")
    ?.split(",")[0]
    ?.trim();
  if (forwardedFor) return forwardedFor;

  const ua = (req.headers.get("user-agent") || "none").slice(0, 48);
  return `unknown:${ua}`;
}

function pruneExpiredRateLimits(now: number): void {
  for (const [key, entry] of rateLimitMap.entries()) {
    const valid = entry.timestamps.filter(
      (time) => now - time < RATE_LIMIT_WINDOW_MS
    );
    if (valid.length === 0) {
      rateLimitMap.delete(key);
    } else if (valid.length !== entry.timestamps.length) {
      rateLimitMap.set(key, { timestamps: valid });
    }
  }
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const existing = rateLimitMap.get(ip);

  if (existing) {
    const validTimestamps = existing.timestamps.filter(
      (time) => now - time < RATE_LIMIT_WINDOW_MS
    );
    if (validTimestamps.length >= MAX_REQUESTS_PER_WINDOW) {
      rateLimitMap.set(ip, { timestamps: validTimestamps });
      return true;
    }
    validTimestamps.push(now);
    rateLimitMap.set(ip, { timestamps: validTimestamps });
    return false;
  }

  if (rateLimitMap.size >= MAX_RATE_LIMIT_ENTRIES) {
    pruneExpiredRateLimits(now);
    if (rateLimitMap.size >= MAX_RATE_LIMIT_ENTRIES) {
      const oldestKey = rateLimitMap.keys().next().value;
      if (oldestKey !== undefined) {
        rateLimitMap.delete(oldestKey);
      }
    }
  }

  rateLimitMap.set(ip, { timestamps: [now] });
  return false;
}

function stripSingleLineControls(value: string): string {
  return value.replace(/[\u0000-\u001F\u007F]/g, "").trim();
}

function stripUnsafeMessageControls(value: string): string {
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
}

export async function POST(req: NextRequest) {
  try {
    // 1. Validasi Content-Type dan ukuran payload
    const contentType = req.headers.get("content-type")?.toLowerCase() || "";
    if (!contentType.includes("application/json")) {
      return NextResponse.json(
        {
          success: false,
          error: "Format Content-Type harus application/json.",
        },
        { status: 415 }
      );
    }

    const contentLength = Number(req.headers.get("content-length") || 0);
    if (Number.isFinite(contentLength) && contentLength > MAX_PAYLOAD_BYTES) {
      return NextResponse.json(
        {
          success: false,
          error: "Ukuran payload terlalu besar (maksimal 16 KB).",
        },
        { status: 413 }
      );
    }

    // 2. Ekstrak IP klien untuk Rate Limiting
    const ip = getClientIp(req);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Too many messages sent. Please wait a few minutes before trying again.",
        },
        { status: 429 }
      );
    }

    // 3. Parse body request dan pastikan plain object
    let rawBody: unknown;
    try {
      rawBody = await req.json();
    } catch {
      return NextResponse.json(
        { success: false, error: "Payload data tidak valid (format JSON rusak)." },
        { status: 400 }
      );
    }

    if (rawBody === null || typeof rawBody !== "object" || Array.isArray(rawBody)) {
      return NextResponse.json(
        { success: false, error: "Payload JSON harus berupa objek." },
        { status: 400 }
      );
    }

    const body = rawBody as Record<string, unknown>;
    const isEn = body.language === "EN";
    const msg = (en: string, id: string) => (isEn ? en : id);

    const { name, email, subject, message, botField } = body;

    // 4. Honeypot check (mendeteksi spam bot tanpa mencatat nilai raw)
    if (botField && String(botField).trim().length > 0) {
      console.warn("Bot detected via honeypot trap:", {
        ip,
        botFieldLength: String(botField).trim().length,
      });
      return NextResponse.json(
        {
          success: true,
          message: msg(
            "Your message has been received.",
            "Pesan Anda berhasil diterima."
          ),
        },
        { status: 200 }
      );
    }

    // 5. Sanitasi & Validasi Server-Side
    const cleanName = typeof name === "string" ? stripSingleLineControls(name) : "";
    const cleanEmail = typeof email === "string" ? stripSingleLineControls(email) : "";
    const cleanSubject =
      typeof subject === "string" ? stripSingleLineControls(subject) : "";
    const cleanMessage =
      typeof message === "string" ? stripUnsafeMessageControls(message) : "";

    if (!cleanName || cleanName.length < 2 || cleanName.length > 100) {
      return NextResponse.json(
        {
          success: false,
          error: msg(
            "Name is required and must be between 2 and 100 characters.",
            "Nama wajib diisi dan memiliki panjang 2 hingga 100 karakter."
          ),
        },
        { status: 400 }
      );
    }

    if (!cleanEmail || !EMAIL_REGEX.test(cleanEmail) || cleanEmail.length > 120) {
      return NextResponse.json(
        {
          success: false,
          error: msg(
            "Invalid email address. Please enter a valid email.",
            "Alamat email tidak valid. Masukkan format email yang benar."
          ),
        },
        { status: 400 }
      );
    }

    if (cleanSubject && cleanSubject.length > 150) {
      return NextResponse.json(
        {
          success: false,
          error: msg(
            "Subject must be at most 150 characters.",
            "Subjek pesan maksimal 150 karakter."
          ),
        },
        { status: 400 }
      );
    }

    if (!cleanMessage || cleanMessage.length < 5 || cleanMessage.length > 3000) {
      return NextResponse.json(
        {
          success: false,
          error: msg(
            "Message is required and must be between 5 and 3000 characters.",
            "Isi pesan wajib diisi dan memiliki panjang 5 hingga 3000 karakter."
          ),
        },
        { status: 400 }
      );
    }

    // 6. Simpan ke database Turso & kirim notifikasi email via Resend
    let dbSaved = false;
    let emailSent = false;

    if (turso) {
      try {
        await turso.execute({
          sql: "INSERT INTO messages (name, email, subject, message, status) VALUES (?, ?, ?, ?, 'unread')",
          args: [cleanName, cleanEmail, cleanSubject || null, cleanMessage],
        });
        dbSaved = true;
      } catch (dbError) {
        console.error("Gagal insert pesan ke Turso:", dbError);
      }
    }

    if (isResendConfigured()) {
      const emailResult = await sendContactEmail({
        name: cleanName,
        email: cleanEmail,
        subject: cleanSubject || undefined,
        message: cleanMessage,
      });
      emailSent = emailResult.sent;
    }

    if (!dbSaved && !emailSent) {
      return NextResponse.json(
        {
          success: false,
          error: msg(
            "Failed to deliver your message. Please try again later.",
            "Gagal mengirim pesan. Silakan coba kembali nanti."
          ),
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: msg(
          "Your message has been sent! Thank you for reaching out.",
          "Pesan Anda berhasil dikirim! Terima kasih telah menghubungi saya."
        ),
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Internal API error di /api/contact:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Terjadi kesalahan internal pada server saat memproses pesan.",
      },
      { status: 500 }
    );
  }
}
