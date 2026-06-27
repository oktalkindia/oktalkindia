import { NextRequest, NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/auth";
import { getCloudflareEnv } from "@/lib/cloudflare";

async function uploadToCloudinary(file: File): Promise<string> {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const uploadPreset = process.env.CLOUDINARY_UPLOAD_PRESET;

  if (!cloudName || !uploadPreset) {
    throw new Error("Cloudinary credentials missing");
  }

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", uploadPreset);

  const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
    method: "POST",
    body: formData,
  });

  const data = await response.json();
  if (!response.ok || !data.secure_url) {
    throw new Error(data.error?.message || "Cloudinary upload failed");
  }

  return data.secure_url as string;
}

async function uploadLocally(file: File): Promise<string> {
  const fs = await import("fs/promises");
  const path = await import("path");
  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const ext = path.extname(file.name) || ".jpg";
  const filename = `${Date.now()}-${Math.random().toString(16).slice(2)}${ext}`;

  const uploadDir = path.join(process.cwd(), "public", "uploads");
  await fs.mkdir(uploadDir, { recursive: true });
  await fs.writeFile(path.join(uploadDir, filename), buffer);

  return `/uploads/${filename}`;
}

async function uploadToR2(file: File): Promise<string> {
  const path = await import("path");
  const env = getCloudflareEnv();
  const bucket = (env?.ASSETS_BUCKET as R2Bucket | undefined) || null;

  if (!bucket) {
    throw new Error("R2 binding ASSETS_BUCKET is missing");
  }

  const ext = path.extname(file.name) || ".jpg";
  const key = `uploads/${Date.now()}-${Math.random().toString(16).slice(2)}${ext}`;
  const body = await file.arrayBuffer();
  await bucket.put(key, body, {
    httpMetadata: { contentType: file.type || "application/octet-stream" },
  });

  return `/api/uploads/${key}`;
}

export async function POST(request: NextRequest) {
  try {
    const ok = await isAdminRequest(request);
    if (!ok) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
      return NextResponse.json({ error: "file is required" }, { status: 400 });
    }

    const useCloudinary = process.env.USE_CLOUDINARY === "true";
    const useR2 = process.env.USE_R2_UPLOADS === "true";

    let imageUrl: string;
    if (useCloudinary) {
      imageUrl = await uploadToCloudinary(file);
    } else if (useR2) {
      imageUrl = await uploadToR2(file);
    } else {
      imageUrl = await uploadLocally(file);
    }

    return NextResponse.json({ imageUrl });
  } catch (error) {
    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
