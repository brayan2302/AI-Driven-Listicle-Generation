import { NextRequest, NextResponse } from "next/server";
import { supabase, supabaseAdmin } from "@/lib/supabase";
import type { Listicle } from "@/types";

export async function GET() {
  try {
    const { data, error } = await supabase
      .from("listicles")
      .select("*")
      .order("createdAt", { ascending: false });

    if (error) {
      console.error("[GET /api/listicles] Supabase error:", error.message);
      return NextResponse.json(
        { error: "Failed to fetch listicles." },
        { status: 500 }
      );
    }

    return NextResponse.json(data as Listicle[], { status: 200 });
  } catch (err) {
    console.error("[GET /api/listicles] Unexpected error:", err);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { error: "Falta el parámetro 'id' en la solicitud." },
        { status: 400 }
      );
    }

    // 1. Delete file from storage bucket if it exists
    const BUCKET_NAME = "listicles-bucket";
    const fileName = `${id}.html`;
    const { error: storageError } = await supabaseAdmin.storage
      .from(BUCKET_NAME)
      .remove([fileName]);

    if (storageError) {
      console.warn(`[DELETE /api/listicles] Storage deletion warn for ${fileName}:`, storageError.message);
    }

    // 2. Delete row from the database
    const { error: dbError } = await supabaseAdmin
      .from("listicles")
      .delete()
      .eq("id", id);

    if (dbError) {
      console.error("[DELETE /api/listicles] Database deletion error:", dbError.message);
      return NextResponse.json(
        { error: "No se pudo eliminar el registro de la base de datos." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { message: "Listicle eliminado con éxito." },
      { status: 200 }
    );
  } catch (err) {
    console.error("[DELETE /api/listicles] Unexpected error:", err);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
