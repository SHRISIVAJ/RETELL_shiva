import { NextRequest, NextResponse } from "next/server";
import Retell from "retell-sdk";

// Initialize Retell client
const retellClient = new Retell({
  apiKey: process.env.RETELL_API_KEY || "",
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { metadata } = body;

    // Check if API key is configured
    if (!process.env.RETELL_API_KEY) {
      return NextResponse.json(
        { error: "Retell API key not configured" },
        { status: 500 }
      );
    }

    // Check if Agent ID is configured
    if (!process.env.NEXT_PUBLIC_RETELL_AGENT_ID) {
      return NextResponse.json(
        { error: "Retell Agent ID not configured" },
        { status: 500 }
      );
    }

    // Create a web call using Retell SDK
    const webCallResponse = await retellClient.call.createWebCall({
      agent_id: process.env.NEXT_PUBLIC_RETELL_AGENT_ID,
      metadata: metadata || {},
      retell_llm_dynamic_variables: {
        hotel_name: "Grand Stay Hotel",
        current_date: new Date().toLocaleDateString(),
      },
    });

    return NextResponse.json({
      access_token: webCallResponse.access_token,
      call_id: webCallResponse.call_id,
    });
  } catch (error) {
    console.error("Error creating web call:", error);
    return NextResponse.json(
      { error: "Failed to create web call" },
      { status: 500 }
    );
  }
}
