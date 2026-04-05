import { getStorageObjectPathFromPublicUrl } from "@/lib/storage-path";
import { createClient } from "@/lib/supabase/server";

/**
 * Upload a file to Supabase Storage
 * @param {string} bucket - The storage bucket name
 * @param {string} path - The path where the file should be stored
 * @param {File|Blob|ArrayBuffer|Buffer} file - The file to upload
 * @returns {Promise<{path: string, url: string}>}
 */
export async function uploadFile(bucket, path, file) {
  const supabase = await createClient();

  const { data, error } = await supabase.storage
    .from(bucket)
    .upload(path, file, {
      cacheControl: "3600",
      upsert: false,
    });

  if (error) {
    console.error("Storage upload error:", error);
    throw error;
  }

  const {
    data: { publicUrl },
  } = supabase.storage.from(bucket).getPublicUrl(data.path);

  return { path: data.path, url: publicUrl };
}

/**
 * Delete a file from Supabase Storage
 * @param {string} bucket - The storage bucket name
 * @param {string} path - The path of the file to delete
 */
export async function deleteFile(bucket, path) {
  const supabase = await createClient();

  const { error } = await supabase.storage.from(bucket).remove([path]);

  if (error) {
    console.error("Storage delete error:", error);
    throw error;
  }
}

/**
 * Delete an object given its public URL (same bucket layout as uploads).
 * Best-effort: logs and ignores delete errors (e.g. old file already removed).
 * No-op if URL is missing or not a matching Supabase public URL.
 * @param {string} bucket
 * @param {string|null|undefined} publicUrl
 */
export async function deleteFileByPublicUrl(bucket, publicUrl) {
  if (!publicUrl) return;
  const path = getStorageObjectPathFromPublicUrl(publicUrl, bucket);
  if (!path) return;
  try {
    await deleteFile(bucket, path);
  } catch (e) {
    console.warn("deleteFileByPublicUrl failed:", e);
  }
}

/**
 * Get public URL for a file in Supabase Storage
 * @param {string} bucket - The storage bucket name
 * @param {string} path - The path of the file
 * @returns {string} Public URL
 */
export async function getPublicUrl(bucket, path) {
  const supabase = await createClient();

  const {
    data: { publicUrl },
  } = supabase.storage.from(bucket).getPublicUrl(path);

  return publicUrl;
}
