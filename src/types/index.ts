// ============================================================
// Listicle Admin Tool — Type Definitions
// ============================================================

/** Possible states of a listicle generation pipeline. */
export type ListicleStatus = "Pending" | "In-Progress" | "Completed" | "Failed";

/** Represents a single listicle record stored in Supabase. */
export interface Listicle {
  /** UUID primary key. */
  id: string;

  /** Human-readable name of the product. */
  productName: string;

  /** External URL of the product being reviewed. */
  productUrl: string;

  /** Current pipeline status. */
  status: ListicleStatus;

  /** Public URL of the generated HTML file in Supabase Storage (null until completed). */
  url: string | null;

  /** ISO 8601 timestamp of when the record was created. */
  createdAt: string;
}

/** Payload sent by n8n to the callback endpoint. */
export interface CallbackPayload {
  /** UUID of the listicle record to update. */
  id: string;

  /** Generated HTML string content. */
  html: string;

  /** Final status: "Completed" or "Failed". */
  status: "Completed" | "Failed";
}

/** Shape of the data sent to the n8n webhook. */
export interface WebhookPayload {
  /** UUID of the listicle record. */
  id: string;

  /** Product name. */
  productName: string;

  /** Product URL. */
  productUrl: string;

  /** Parsed JSON content from the research file. */
  researchData: unknown;

  /** Callback URL for n8n to call when done. */
  callbackUrl: string;
}
