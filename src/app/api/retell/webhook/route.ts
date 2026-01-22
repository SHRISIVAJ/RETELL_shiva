import { NextRequest, NextResponse } from "next/server";
import Retell from "retell-sdk";

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const signature = request.headers.get("x-retell-signature");

    // Verify webhook signature
    if (process.env.RETELL_API_KEY && signature) {
      const isValid = Retell.verify(
        body,
        process.env.RETELL_API_KEY,
        signature
      );

      if (!isValid) {
        console.error("Invalid webhook signature");
        return NextResponse.json(
          { error: "Invalid signature" },
          { status: 401 }
        );
      }
    }

    const payload = JSON.parse(body);
    const { event, call } = payload;

    console.log(`Webhook received: ${event}`);

    // Handle different webhook events
    switch (event) {
      case "call_started":
        console.log(`Call started: ${call.call_id}`);
        // You can save call info to database here
        break;

      case "call_ended":
        console.log(`Call ended: ${call.call_id}`);
        console.log(`Duration: ${call.duration_ms}ms`);
        console.log(`End reason: ${call.disconnection_reason}`);
        // You can save call summary to database here
        break;

      case "call_analyzed":
        console.log(`Call analyzed: ${call.call_id}`);
        if (call.call_analysis) {
          console.log("Analysis:", call.call_analysis);
        }
        // You can process call analysis here (sentiment, summary, etc.)
        break;

      default:
        console.log(`Unhandled event: ${event}`);
    }

    // Return 204 to acknowledge receipt
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    console.error("Webhook error:", error);
    return NextResponse.json(
      { error: "Webhook processing failed" },
      { status: 500 }
    );
  }
}

// Also handle GET for webhook verification if needed
export async function GET() {
  return NextResponse.json({ status: "Webhook endpoint active" });
}
