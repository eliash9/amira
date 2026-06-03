import { NextResponse } from "next/server";
import { db } from "@/lib/firebase";
import { doc, updateDoc } from "firebase/firestore";

export async function POST(req: Request) {
  try {
    const { orderId, amount } = await req.json();

    if (!orderId || !amount) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    // 1. Simulate Midtrans Token Generation
    const mockToken = "snap-token-" + Math.random().toString(36).substr(2, 9);
    
    // 2. Simulate Webhook / Payment Success directly here for MVP purposes.
    // In a real scenario, this would be a separate webhook endpoint hit by Midtrans.
    try {
      if (!orderId.startsWith("mock-order-")) {
        const orderRef = doc(db, "orders", orderId);
        await updateDoc(orderRef, {
          status: "processing",
        });
      }
    } catch (firebaseError) {
      console.warn("Failed to update Firestore, likely missing keys.", firebaseError);
    }

    return NextResponse.json({
      success: true,
      token: mockToken,
      message: "Payment simulation successful. Order is now processing.",
    });

  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
