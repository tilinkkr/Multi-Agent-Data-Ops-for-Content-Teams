import { NextResponse } from "next/server";
import { antigravity } from "@/core/antigravity";

export async function POST(req: Request) {
    try {
        const { prd } = await req.json();

        if (!prd) {
            return NextResponse.json(
                { error: "PRD is required" },
                { status: 400 }
            );
        }

        const result = await antigravity(prd);

        return NextResponse.json(result);
    } catch (error: any) {
        console.error("API Error:", error);
        return NextResponse.json(
            { error: "Internal Server Error", details: error.message },
            { status: 500 }
        );
    }
}
