import "dotenv/config";
import * as path from 'path';

console.log("--- Diagnostic Start ---");
console.log("Current Directory:", __dirname);
console.log("Env path resolved:", path.resolve(__dirname, ".env"));

try {
    const fs = require('fs');
    if (fs.existsSync('.env')) {
        console.log(".env file exists.");
        const envContent = fs.readFileSync('.env', 'utf8');
        console.log(".env content length:", envContent.length);
        // Don't log full content for security, but check keys
        console.log("Starts with GEMINI:", envContent.includes("GEMINI_API_KEY"));
        console.log("Starts with SUPABASE:", envContent.includes("SUPABASE_URL"));
    } else {
        console.log(".env file DOES NOT exist.");
    }
} catch (e) {
    console.error("FS Error:", e);
}

console.log("Loading Supabase...");
try {
    const { createClient } = require("@supabase/supabase-js");
    console.log("Supabase SDK loaded.");

    const url = process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_ANON_KEY;

    console.log("Supabase URI available:", !!url);
    console.log("Supabase Key available:", !!key);

    if (url && key) {
        const client = createClient(url, key);
        console.log("Supabase client initialized.");
    } else {
        console.log("Skipping client init due to missing keys.");
    }
} catch (e) {
    console.error("Supabase Error:", e);
}

console.log("--- Diagnostic End ---");
