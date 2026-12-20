import { NextResponse } from "next/server";
import { resolveChatNode } from "@/lib/chat-payloads";

export async function POST(request: Request) {
  let body: { payload?: string; message?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request format" },
      { status: 400 }
    );
  }

  const node = resolveChatNode({
    payload: body.payload,
    message: body.message,
  });

  return NextResponse.json({
    message: node.message,
    payload: node.payload,
    replies: node.replies,
  });
}
