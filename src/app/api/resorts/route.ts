import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAllResorts, createResort, updateResort, deleteResortById } from "@/lib/resorts-storage";
import { isAuthenticatedAdminRequest } from "@/lib/admin-auth";

const NO_CACHE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
};

function revalidateResortRoutes() {
  try {
    revalidatePath("/");
    revalidatePath("/stays");
    revalidatePath("/stays/[slug]", "page");
  } catch {
    // Ignore outside Next.js request context
  }
}

export async function GET() {
  try {
    const resorts = getAllResorts();
    return NextResponse.json(resorts, { headers: NO_CACHE_HEADERS });
  } catch (error) {
    console.error("GET /api/resorts error:", error);
    return NextResponse.json(
      { error: "Failed to fetch resorts" },
      { status: 500, headers: NO_CACHE_HEADERS }
    );
  }
}

export async function POST(request: Request) {
  try {
    if (!(await isAuthenticatedAdminRequest(request))) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401, headers: NO_CACHE_HEADERS });
    }
    const body = await request.json();

    if (!body.name || !body.destination) {
      return NextResponse.json(
        { error: "Resort name and destination are required" },
        { status: 400, headers: NO_CACHE_HEADERS }
      );
    }

    const newResort = createResort(body);
    revalidateResortRoutes();

    return NextResponse.json(
      { success: true, resort: newResort },
      { status: 201, headers: NO_CACHE_HEADERS }
    );
  } catch (error) {
    console.error("POST /api/resorts error:", error);
    return NextResponse.json(
      { error: "Failed to create resort" },
      { status: 500, headers: NO_CACHE_HEADERS }
    );
  }
}

export async function PUT(request: Request) {
  try {
    if (!(await isAuthenticatedAdminRequest(request))) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401, headers: NO_CACHE_HEADERS });
    }
    const body = await request.json();
    const { id, ...updates } = body;

    if (!id) {
      return NextResponse.json(
        { error: "Resort id is required for updating" },
        { status: 400, headers: NO_CACHE_HEADERS }
      );
    }

    const updated = updateResort(id, updates);
    if (!updated) {
      return NextResponse.json(
        { error: "Resort not found" },
        { status: 404, headers: NO_CACHE_HEADERS }
      );
    }

    revalidateResortRoutes();
    return NextResponse.json(
      { success: true, resort: updated },
      { headers: NO_CACHE_HEADERS }
    );
  } catch (error) {
    console.error("PUT /api/resorts error:", error);
    return NextResponse.json(
      { error: "Failed to update resort" },
      { status: 500, headers: NO_CACHE_HEADERS }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    if (!(await isAuthenticatedAdminRequest(request))) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401, headers: NO_CACHE_HEADERS });
    }
    const { searchParams } = new URL(request.url);
    const idFromQuery = searchParams.get("id");

    let id = idFromQuery;
    if (!id) {
      const body = await request.json().catch(() => ({}));
      id = body.id;
    }

    if (!id) {
      return NextResponse.json(
        { error: "Resort id is required for deletion" },
        { status: 400, headers: NO_CACHE_HEADERS }
      );
    }

    const success = deleteResortById(id);
    if (!success) {
      return NextResponse.json(
        { error: "Failed to delete resort" },
        { status: 404, headers: NO_CACHE_HEADERS }
      );
    }

    revalidateResortRoutes();
    return NextResponse.json(
      { success: true, deletedId: id },
      { headers: NO_CACHE_HEADERS }
    );
  } catch (error) {
    console.error("DELETE /api/resorts error:", error);
    return NextResponse.json(
      { error: "Failed to delete resort" },
      { status: 500, headers: NO_CACHE_HEADERS }
    );
  }
}
