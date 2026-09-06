export interface BackendQuestionOption {
  id: number;
  option_key: string;
  label_en: string;
  label_ur: string;
  subtitle_en: string | null;
  subtitle_ur: string | null;
  icon: string | null;
  order_num: number;
}

export interface BackendQuestion {
  id: number;
  slug: string;
  step_number: number;
  eyebrow_en: string;
  eyebrow_ur: string;
  title_en: string;
  title_ur: string;
  subtitle_en: string | null;
  subtitle_ur: string | null;
  placeholder_en: string | null;
  placeholder_ur: string | null;
  error_message_en: string | null;
  error_message_ur: string | null;
  type: string;
  required: boolean;
  order_num: number;
  options: BackendQuestionOption[];
}

export interface SubmitRSVPPayload {
  guest_name: string;
  family_side: string;
  attending: string;
  answers?: Record<string, any>;
}

export async function fetchQuestionsFromBackend(): Promise<BackendQuestion[] | null> {
  try {
    const res = await fetch("/api/questions", {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      // 5-second timeout so user interface is never delayed if server is unreachable
      signal: AbortSignal.timeout(5000),
    });

    if (!res.ok) {
      console.warn(`Failed to fetch questions from backend: HTTP ${res.status}`);
      return null;
    }

    const data = await res.json();
    if (data && data.success && Array.isArray(data.data) && data.data.length > 0) {
      return data.data;
    }
    return null;
  } catch (err) {
    console.warn("Backend questions fetch skipped (using local defaults):", (err as Error).message);
    return null;
  }
}

export interface RSVPRecord {
  id: number;
  guest_name: string;
  family_side: string;
  attending: string;
  answers: Record<string, any>;
  submitted_at: string;
}

export interface RSVPStats {
  total: number;
  attending: number;
  notAttending: number;
  brideSide: number;
  groomSide: number;
  bothSides: number;
}

export interface FetchRSVPsResponse {
  success: boolean;
  stats: RSVPStats;
  data: RSVPRecord[];
}

export async function fetchRSVPsFromBackend(): Promise<FetchRSVPsResponse | null> {
  try {
    const res = await fetch("/api/rsvps", {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      cache: "no-store",
    });

    if (!res.ok) {
      console.warn(`Failed to fetch RSVPs: HTTP ${res.status}`);
      return null;
    }

    const json = await res.json();
    if (json && json.success) {
      return json;
    }
    return null;
  } catch (err) {
    console.warn("Backend RSVPs fetch error:", (err as Error).message);
    return null;
  }
}

export async function submitRSVPToBackend(payload: SubmitRSVPPayload): Promise<boolean> {
  try {
    const res = await fetch("/api/rsvps", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(6000),
    });

    if (res.ok) {
      return true;
    }
    console.warn(`Backend RSVP submission responded with HTTP ${res.status}`);
    return false;
  } catch (err) {
    console.warn("Backend RSVP submission error:", (err as Error).message);
    return false;
  }
}

