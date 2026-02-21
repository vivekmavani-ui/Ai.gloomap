import { NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase";

export async function POST(request: Request) {
  const body = await request.json();
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    return NextResponse.json(
      { warning: "Supabase is not configured. Save skipped.", project: body },
      { status: 202 },
    );
  }

  const { data, error } = await supabase.from("projects").insert(body).select("id").single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ id: data.id }, { status: 201 });
}
