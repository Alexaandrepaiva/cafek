import { NextResponse } from "next/server";

import { getSqlClient } from "@/lib/neon";

export async function GET() {
  try {
    const sql = getSqlClient();
    const result = await sql`SELECT NOW() AS now`;

    return NextResponse.json({ ok: true, now: result[0]?.now ?? null });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    );
  }
}
