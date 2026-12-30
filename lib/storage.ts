import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3"

// Endpoint, region and credentials come from the AWS_* variables Neon provides
const s3 = new S3Client({ forcePathStyle: true })

export const UPLOADS_BUCKET = "uploads"

// Keeps a copy of an uploaded file and returns its key. A storage problem
// should not fail the request that is processing the file.
export async function storeUpload(userId: string, file: File) {
  const key = `${userId}/${crypto.randomUUID()}-${file.name.replace(/[^\w.-]+/g, "_")}`
  try {
    await s3.send(
      new PutObjectCommand({
        Bucket: UPLOADS_BUCKET,
        Key: key,
        Body: Buffer.from(await file.arrayBuffer()),
        ContentType: file.type,
      }),
    )
    return key
  } catch (error) {
    console.error("Could not store upload:", error)
    return null
  }
}
