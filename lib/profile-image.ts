import { randomUUID } from "crypto"
import { mkdir, writeFile } from "fs/promises"
import path from "path"

const imageTypes = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
} as const

const maxFileSize = 3 * 1024 * 1024

export async function saveProfileImage(file: File, userId: string) {
  if (!(file.type in imageTypes)) throw new Error("Choose a JPG, PNG, or WebP image.")
  if (file.size > maxFileSize) throw new Error("Profile photos must be 3 MB or smaller.")

  const extension = imageTypes[file.type as keyof typeof imageTypes]
  const filename = `${userId}-${randomUUID()}.${extension}`
  const directory = path.join(process.cwd(), "public", "uploads", "profile-images")
  await mkdir(directory, { recursive: true })
  await writeFile(path.join(directory, filename), Buffer.from(await file.arrayBuffer()))
  return `/uploads/profile-images/${filename}`
}
