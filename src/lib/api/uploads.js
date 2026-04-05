import { MENU_IMAGES_BUCKET } from "@/lib/api/constants";
import { deleteFile, deleteFileByPublicUrl, uploadFile } from "@/lib/storage";

/**
 * Upload a new object, persist URL in DB, then remove the previous public file.
 * If persist fails, rolls back the new upload so the old image URL stays valid.
 *
 * @param {object} opts
 * @param {string} [opts.bucket]
 * @param {string} opts.storagePath - Path inside the bucket
 * @param {ArrayBuffer} opts.fileBuffer
 * @param {string|null|undefined} opts.previousPublicUrl
 * @param {(publicUrl: string) => Promise<{ error: import("@supabase/supabase-js").PostgrestError | null }>} opts.persist
 */
export async function replaceUploadedImage({
  bucket = MENU_IMAGES_BUCKET,
  storagePath,
  fileBuffer,
  previousPublicUrl,
  persist,
}) {
  const { path: newPath, url: publicUrl } = await uploadFile(
    bucket,
    storagePath,
    Buffer.from(fileBuffer),
  );

  const { error } = await persist(publicUrl);

  if (error) {
    console.error("Persist failed after upload:", error);
    await rollbackNewUpload(bucket, newPath);
    return { ok: false, error };
  }

  await deleteFileByPublicUrl(bucket, previousPublicUrl);
  return { ok: true, imageUrl: publicUrl };
}

/**
 * @param {string} bucket
 * @param {string} path
 */
export async function rollbackNewUpload(bucket, path) {
  if (!path) return;
  try {
    await deleteFile(bucket, path);
  } catch (rollbackErr) {
    console.warn("Could not remove failed upload:", rollbackErr);
  }
}
