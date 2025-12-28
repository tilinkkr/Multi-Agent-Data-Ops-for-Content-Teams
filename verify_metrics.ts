import "dotenv/config";
import { supabase } from "./lib/supabase";

async function verifyMetrics() {
    const { data, error } = await supabase
        .from("run_metrics")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(1);

    if (error) {
        console.error("Error fetching metrics:", error);
    } else {
        console.log("Latest Run Metrics:", JSON.stringify(data, null, 2));
    }
}

verifyMetrics();
