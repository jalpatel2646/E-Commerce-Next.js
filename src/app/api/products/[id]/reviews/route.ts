import { NextResponse } from "next/server";
import { getReviewsByProduct } from "@/lib/services/review.service";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  try {
    const reviews = await getReviewsByProduct(id);
    return NextResponse.json({ reviews }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Failed to load reviews." },
      { status: 500 }
    );
  }
}
