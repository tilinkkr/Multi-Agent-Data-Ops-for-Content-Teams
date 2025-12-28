import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET() {
    try {
        // 1. Get the latest run_id (using created_at desc)
        const { data: latestRun } = await supabase
            .from("agent_logs")
            .select("run_id")
            .order("created_at", { ascending: false })
            .limit(1)
            .single();

        if (!latestRun) {
            return NextResponse.json([]);
        }

        // 2. Fetch all logs for that run_id
        const { data: logs } = await supabase
            .from("agent_logs")
            .select("*")
            .eq("run_id", latestRun.run_id)
            .order("created_at", { ascending: true });

        return NextResponse.json(logs);
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
