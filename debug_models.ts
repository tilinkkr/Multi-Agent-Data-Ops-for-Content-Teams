import * as dotenv from "dotenv";
import * as path from "path";
dotenv.config({ path: path.resolve(__dirname, ".env") });

async function listModels() {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
        console.log("No API Key found");
        return;
    }

    const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${key}`;
    try {
        const response = await fetch(url);
        const data = await response.json();
        if (data.error) {
            console.error("API Error:", data.error);
            require('fs').writeFileSync('models_error.json', JSON.stringify(data.error, null, 2));
        } else {
            console.log("Models fetched. Saving to models.json");
            require('fs').writeFileSync('models.json', JSON.stringify(data, null, 2));
        }
    } catch (e) {
        console.error("Network Error:", e);
    }
}

listModels();
