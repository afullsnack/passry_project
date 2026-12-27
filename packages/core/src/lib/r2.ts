import type { R2Bucket } from "@cloudflare/workers-types";

export interface R2Storage {
  bucket: R2Bucket;
  bucketName: string;
}

export function createR2Storage(bucket: R2Bucket, bucketName: string): R2Storage {
  return { bucket, bucketName };
}

export async function uploadToR2(
  storage: R2Storage,
  key: string,
  body: ArrayBuffer | Blob,
  contentType?: string,
) {
  await storage.bucket.put(key, body, {
    httpMetadata: contentType ? { contentType } : undefined,
  });

  return {
    key,
    bucket: storage.bucketName,
    url: `https://${storage.bucketName}.r2.cloudflarestorage.com/${key}`,
  };
}

export async function getFromR2(storage: R2Storage, key: string) {
  const object = await storage.bucket.get(key);
  if (!object) return null;
  return object;
}

export async function deleteFromR2(storage: R2Storage, key: string) {
  await storage.bucket.delete(key);
}
