import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

const BUCKET_NAME = "listicles-bucket";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    const download = searchParams.get("download") === "true";

    if (!id) {
      return new NextResponse("Missing 'id' parameter.", { status: 400 });
    }

    const fileName = `${id}.html`;

    // Download the file from Supabase Storage
    const { data, error } = await supabaseAdmin.storage
      .from(BUCKET_NAME)
      .download(fileName);

    if (error || !data) {
      console.error(`[GET /api/preview] Error downloading ${fileName}:`, error?.message);
      return new NextResponse("Listicle HTML file not found or generation is not complete.", { status: 404 });
    }

    // Convert Blob to ArrayBuffer and then to Buffer
    const arrayBuffer = await data.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Set the headers
    const headers = new Headers();
    headers.set("Content-Type", "text/html; charset=utf-8");

    if (download) {
      headers.set("Content-Disposition", `attachment; filename="${id}.html"`);
    } else {
      headers.set("Content-Disposition", "inline");
    }

    // Return the response forcing UTF-8 encoding
    return new NextResponse(buffer, {
      status: 200,
      headers,
    });
  } catch (err) {
    console.error("[GET /api/preview] Unexpected error:", err);
    return new NextResponse("Internal server error.", { status: 500 });
  }
}
