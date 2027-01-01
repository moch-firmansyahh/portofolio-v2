export interface ContactMessagePayload {
  name: string;
  email: string;
  subject?: string;
  message: string;
  botField?: string; // Honeypot field
  language?: "EN" | "ID";
}

export interface ContactApiResponse {
  success: boolean;
  message?: string;
  error?: string;
}
