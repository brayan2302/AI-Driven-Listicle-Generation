// ============================================================
// POST /api/callback — n8n calls this with the final HTML
// ============================================================

import { NextRequest, NextResponse } from "next/server";
import { supabase, supabaseAdmin } from "@/lib/supabase";
import type { CallbackPayload } from "@/types";

const BUCKET_NAME = "listicles-bucket";

export async function POST(request: NextRequest) {
  try {
    // ---- 1. Parse & validate body ----
    const body = (await request.json()) as Partial<CallbackPayload>;

    if (!body.id || !body.status) {
      return NextResponse.json(
        { error: "Missing required fields: id, status." },
        { status: 400 }
      );
    }

    const { id, html, status } = body;

    // ---- 2. Handle "Failed" status directly ----
    if (status === "Failed") {
      const { error: updateError } = await supabaseAdmin
        .from("listicles")
        .update({ status: "Failed" })
        .eq("id", id);

      if (updateError) {
        console.error("[POST /api/callback] Failed to update status:", updateError.message);
      }

      return NextResponse.json({ message: "Status updated to Failed." }, { status: 200 });
    }

    // ---- 3. Handle "Completed" — upload HTML to Storage ----
    if (status === "Completed") {
      if (!html) {
        // If no HTML was provided, mark as Failed
        await supabaseAdmin
          .from("listicles")
          .update({ status: "Failed" })
          .eq("id", id);

        return NextResponse.json(
          { error: "Missing html field for Completed status." },
          { status: 400 }
        );
      }

      const fileName = `${id}.html`;

      // Double shielding UTF-8: Force binary buffer encoded in UTF-8
      const htmlBuffer = Buffer.from(html, "utf-8");

      // Upload the HTML Buffer as a file to Supabase Storage with explicit charset
      const { error: uploadError } = await supabaseAdmin.storage
        .from(BUCKET_NAME)
        .upload(fileName, htmlBuffer, {
          contentType: "text/html; charset=utf-8",
          upsert: true,
        });

      if (uploadError) {
        console.error("[POST /api/callback] Upload error:", uploadError.message);

        await supabaseAdmin
          .from("listicles")
          .update({ status: "Failed" })
          .eq("id", id);

        return NextResponse.json(
          { error: "Failed to upload HTML to storage." },
          { status: 500 }
        );
      }

      // Get public URL
      const { data: publicUrlData } = supabaseAdmin.storage
        .from(BUCKET_NAME)
        .getPublicUrl(fileName);

      const publicUrl = publicUrlData?.publicUrl ?? null;

      // Update the listicle record with Completed status and URL
      const { error: updateError } = await supabaseAdmin
        .from("listicles")
        .update({
          status: "Completed",
          url: publicUrl,
        })
        .eq("id", id);

      if (updateError) {
        console.error("[POST /api/callback] Update error:", updateError.message);
        return NextResponse.json(
          { error: "Failed to update listicle record." },
          { status: 500 }
        );
      }

      return NextResponse.json(
        {
          message: "Listicle completed successfully.",
          url: publicUrl,
        },
        { status: 200 }
      );
    }

    // ---- 4. Unknown status ----
    return NextResponse.json(
      { error: `Unknown status: ${status}` },
      { status: 400 }
    );
  } catch (err) {
    console.error("[POST /api/callback] Unexpected error:", err);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
