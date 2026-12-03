import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth-helpers";
import { getOrderById, transitionOrderStatus } from "@/lib/services/order.service";
import { orderStatusValues } from "@/lib/validations/order";

const patchOrderSchema = z.object({
  nextStatus: z.enum(orderStatusValues),
  note: z.string().trim().max(300).optional(),
});

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  try {
    const order = await getOrderById(id, user.id, user.role === "ADMIN");
    if (!order) {
      return NextResponse.json({ error: "Order not found." }, { status: 404 });
    }
    return NextResponse.json({ order }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Failed to load order." },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Malformed JSON request body." },
      { status: 400 }
    );
  }

  const parsed = patchOrderSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Validation failed.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const { id } = await context.params;
  try {
    const result = await transitionOrderStatus({
      orderId: id,
      nextStatus: parsed.data.nextStatus,
      actorId: user.id,
      actorRole: user.role,
      note: parsed.data.note,
    });

    if (result.status !== 200) {
      return NextResponse.json({ error: result.message }, { status: result.status });
    }

    revalidatePath(`/orders/${id}`);
    revalidatePath("/orders");
    revalidatePath(`/admin/orders/${id}`);
    revalidatePath("/admin/orders");
    revalidatePath("/admin");

    return NextResponse.json({ order: result.order }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Failed to update order." },
      { status: 500 }
    );
  }
}
