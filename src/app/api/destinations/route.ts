import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import {
  getAllDestinations,
  createDestination,
  updateDestination,
  deleteDestinationById,
} from "@/lib/destinations-storage";
import { isAuthenticatedAdminRequest } from "@/lib/admin-auth";

const NO_CACHE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
};

function revalidateDestinationRoutes() {
  try {
    revalidatePath("/");
  } catch {
    // Ignore revalidation errors outside Next.js request context
  }
}

export async function GET() {
  try {
    const destinations = getAllDestinations();
    return NextResponse.json(destinations, { headers: NO_CACHE_HEADERS });
  } catch (error) {
    console.error("GET /api/destinations error:", error);
    return NextResponse.json(
      { error: "Failed to fetch destinations" },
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

    if (!body.name) {
      return NextResponse.json(
        { error: "Destination name is required" },
        { status: 400, headers: NO_CACHE_HEADERS }
      );
    }

    const newDestination = createDestination(body);
    revalidateDestinationRoutes();

    return NextResponse.json(
      { success: true, destination: newDestination },
      { status: 201, headers: NO_CACHE_HEADERS }
    );
  } catch (error) {
    console.error("POST /api/destinations error:", error);
    return NextResponse.json(
      { error: "Failed to create destination" },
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
        { error: "Destination id is required for updating" },
        { status: 400, headers: NO_CACHE_HEADERS }
      );
    }

    const updated = updateDestination(id, updates);
    if (!updated) {
      return NextResponse.json(
        { error: "Destination not found" },
        { status: 404, headers: NO_CACHE_HEADERS }
      );
    }

    revalidateDestinationRoutes();
    return NextResponse.json(
      { success: true, destination: updated },
      { headers: NO_CACHE_HEADERS }
    );
  } catch (error) {
    console.error("PUT /api/destinations error:", error);
    return NextResponse.json(
      { error: "Failed to update destination" },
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
        { error: "Destination id is required for deletion" },
        { status: 400, headers: NO_CACHE_HEADERS }
      );
    }

    const success = deleteDestinationById(id);
    if (!success) {
      return NextResponse.json(
        { error: "Destination not found or already deleted" },
        { status: 404, headers: NO_CACHE_HEADERS }
      );
    }

    revalidateDestinationRoutes();
    return NextResponse.json(
      { success: true, deletedId: id },
      { headers: NO_CACHE_HEADERS }
    );
  } catch (error) {
    console.error("DELETE /api/destinations error:", error);
    return NextResponse.json(
      { error: "Failed to delete destination" },
      { status: 500, headers: NO_CACHE_HEADERS }
    );
  }
}
