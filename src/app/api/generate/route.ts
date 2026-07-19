// ============================================================
// POST /api/generate — Start a listicle generation pipeline
// ============================================================

import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import type { WebhookPayload } from "@/types";

const N8N_WEBHOOK_URL =
  process.env.N8N_WEBHOOK_URL ??
  "https://brayanweb.app.n8n.cloud/webhook-test/generate-listicle";

export async function POST(request: NextRequest) {
  try {
    // ---- 1. Parse FormData ----
    const formData = await request.formData();

    const productName = formData.get("productName") as string | null;
    const productUrl = formData.get("productUrl") as string | null;
    const researchFile = formData.get("researchFile") as File | null;

    if (!productName || !productUrl || !researchFile) {
      return NextResponse.json(
        {
          error:
            "Missing required fields: productName, productUrl, researchFile.",
        },
        { status: 400 }
      );
    }

    // ---- 2. Parse the JSON research file ----
    let researchData: unknown;
    try {
      const fileText = await researchFile.text();
      researchData = JSON.parse(fileText);
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON in research file." },
        { status: 400 }
      );
    }

    // ---- 2.5. Check for duplicates in Pending or In-Progress status ----
    const { data: existingByName } = await supabase
      .from("listicles")
      .select("id")
      .eq("productName", productName)
      .in("status", ["Pending", "In-Progress"])
      .limit(1);

    const { data: existingByUrl } = await supabase
      .from("listicles")
      .select("id")
      .eq("productUrl", productUrl)
      .in("status", ["Pending", "In-Progress"])
      .limit(1);

    if ((existingByName && existingByName.length > 0) || (existingByUrl && existingByUrl.length > 0)) {
      return NextResponse.json(
        { error: "Ya existe una generación activa en curso para este producto o URL." },
        { status: 400 }
      );
    }

    // ---- 3. Insert record with status "In-Progress" ----
    const { data: record, error: insertError } = await supabase
      .from("listicles")
      .insert({
        productName,
        productUrl,
        status: "In-Progress",
      })
      .select()
      .single();

    if (insertError || !record) {
      console.error("[POST /api/generate] Insert error:", insertError?.message);
      return NextResponse.json(
        { error: "Failed to create listicle record." },
        { status: 500 }
      );
    }

    // ---- 4. Build the callback URL dynamically ----
    const origin = process.env.NEXT_PUBLIC_APP_URL || request.nextUrl.origin;
    const callbackUrl = `${origin}/api/callback`;

    // ---- 5. Fire-and-forget: send data to n8n webhook ----
    const webhookPayload: WebhookPayload = {
      id: record.id,
      productName,
      productUrl,
      researchData,
      callbackUrl,
    };

    // We intentionally do NOT await this — fire and forget.
    fetch(N8N_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(webhookPayload),
    }).catch((err) => {
      console.error("[POST /api/generate] n8n webhook call failed:", err);
      // Update status to Failed if the webhook call itself fails
      supabase
        .from("listicles")
        .update({ status: "Failed" })
        .eq("id", record.id)
        .then();
    });

    // ---- 6. Respond immediately ----
    return NextResponse.json(
      {
        message: "Listicle generation started.",
        id: record.id,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/generate] Unexpected error:", err);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
