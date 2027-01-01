import type { ContactMessagePayload, ContactApiResponse } from "@/types/contact";

/**
 * Mengirim pesan kontak ke endpoint aman /api/contact
 */
export async function sendContactMessage(
  payload: ContactMessagePayload
): Promise<ContactApiResponse> {
  const isEn = payload.language === "EN";

  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data: ContactApiResponse = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error:
          data.error ||
          (isEn
            ? `Failed to send message (Status ${response.status}).`
            : `Gagal mengirim pesan (Status ${response.status}).`),
      };
    }

    return {
      success: true,
      message:
        data.message ||
        (isEn ? "Your message has been sent!" : "Pesan Anda berhasil dikirim!"),
    };
  } catch (err) {
    const message =
      err instanceof Error
        ? err.message
        : isEn
          ? "A network error occurred."
          : "Terjadi gangguan jaringan.";
    return {
      success: false,
      error: isEn
        ? `Connection failed: ${message}. Please check your network.`
        : `Koneksi gagal: ${message}. Silakan periksa jaringan Anda.`,
    };
  }
}
