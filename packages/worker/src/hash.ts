export async function cacheKey(text: string, targetLang: string): Promise<string> {
  const data = new TextEncoder().encode(`${targetLang}::${text}`);
  const buffer = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(buffer)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}
