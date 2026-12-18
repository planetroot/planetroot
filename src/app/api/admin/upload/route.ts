import { NextResponse } from "next/server";
import path from "path";
import { isAuthenticatedAdminRequest } from "@/lib/admin-auth";

export async function POST(request: Request) {
  try {
    if (!(await isAuthenticatedAdminRequest(request))) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json(
        { error: "No image file provided" },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const originalName = file.name || "upload";
    const ext = path.extname(originalName).toLowerCase();
    const validExts = [".jpg", ".jpeg", ".png", ".webp", ".avif"];

    if (!validExts.includes(ext) && !file.type.startsWith("image/")) {
      return NextResponse.json(
        { error: "Only image files (JPG, PNG, WEBP, AVIF) are supported" },
        { status: 400 }
      );
    }

    const baseName =
      path
        .basename(originalName, ext)
        .toLowerCase()
        .replace(/[^a-z0-9_-]/g, "-")
        .slice(0, 30) || "photo";

    const cleanExt = validExts.includes(ext) ? ext.replace(".", "") : "jpeg";
    const mimeType = cleanExt === "jpg" ? "image/jpeg" : `image/${cleanExt}`;
    const uniqueName = `resort-${baseName}-${Date.now()}${ext || ".jpg"}`;

    const base64Data = buffer.toString("base64");
    const publicUrl = `data:${mimeType};base64,${base64Data}`;

    return NextResponse.json({
      success: true,
      url: publicUrl,
      fileName: uniqueName,
      fileType: "image",
    });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: "Failed to upload image" },
      { status: 500 }
    );
  }
}
