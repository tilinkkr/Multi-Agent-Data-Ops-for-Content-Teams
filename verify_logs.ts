import "dotenv/config";
import { supabase } from "./lib/supabase";

async function verify() {
    const { data, error } = await supabase
        .from("agent_logs")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(1);

    if (error) {
        console.error("Error fetching logs:", error);
    } else {
        console.log("Latest Log Entry:", JSON.stringify(data, null, 2));
    }
}

verify();
