import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAllPackages, createPackage, updatePackage, deletePackageById } from "@/lib/packages-storage";
import { isAuthenticatedAdminRequest } from "@/lib/admin-auth";

const NO_CACHE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
};

function revalidatePackageRoutes() {
  try {
    revalidatePath("/");
    revalidatePath("/packages");
    revalidatePath("/packages/[slug]", "page");
  } catch {
    // Ignore outside Next.js request context
  }
}

export async function GET() {
  try {
    const packages = getAllPackages();
    return NextResponse.json(packages, { headers: NO_CACHE_HEADERS });
  } catch (error) {
    console.error("GET /api/packages error:", error);
    return NextResponse.json(
      { error: "Failed to fetch packages" },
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

    if (!body.title || !body.destination) {
      return NextResponse.json(
        { error: "Package title and destination are required" },
        { status: 400, headers: NO_CACHE_HEADERS }
      );
    }

    const newPackage = createPackage(body);
    revalidatePackageRoutes();

    return NextResponse.json(
      { success: true, package: newPackage },
      { status: 201, headers: NO_CACHE_HEADERS }
    );
  } catch (error) {
    console.error("POST /api/packages error:", error);
    return NextResponse.json(
      { error: "Failed to create package" },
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
        { error: "Package id is required for updating" },
        { status: 400, headers: NO_CACHE_HEADERS }
      );
    }

    const updated = updatePackage(id, updates);
    if (!updated) {
      return NextResponse.json(
        { error: "Package not found" },
        { status: 404, headers: NO_CACHE_HEADERS }
      );
    }

    revalidatePackageRoutes();
    return NextResponse.json(
      { success: true, package: updated },
      { headers: NO_CACHE_HEADERS }
    );
  } catch (error) {
    console.error("PUT /api/packages error:", error);
    return NextResponse.json(
      { error: "Failed to update package" },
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
        { error: "Package id is required for deletion" },
        { status: 400, headers: NO_CACHE_HEADERS }
      );
    }

    const success = deletePackageById(id);
    if (!success) {
      return NextResponse.json(
        { error: "Failed to delete package" },
        { status: 404, headers: NO_CACHE_HEADERS }
      );
    }

    revalidatePackageRoutes();
    return NextResponse.json(
      { success: true, deletedId: id },
      { headers: NO_CACHE_HEADERS }
    );
  } catch (error) {
    console.error("DELETE /api/packages error:", error);
    return NextResponse.json(
      { error: "Failed to delete package" },
      { status: 500, headers: NO_CACHE_HEADERS }
    );
  }
}
