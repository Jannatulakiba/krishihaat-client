export async function uploadImage(file: File): Promise<string> {
  if (!file.type.startsWith("image/")) throw new Error("Choose an image file");
  const body = new FormData();
  body.append("image", file);
  const res = await fetch(`https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_KEY}`, { method: "POST", body });
  const json = await res.json().catch(() => null);
  if (!res.ok || !json?.data?.url) throw new Error("Photo upload failed");
  return json.data.url;
}