import { cookies } from "next/headers";
import { verifyToken } from "./jwt";

export async function getAuthUser(): Promise<bigint | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get("access_token")?.value;
  if (!token) return null;
  try {
    const payload = await verifyToken(token);
    return BigInt(payload.sub);
  } catch {
    return null;
  }
}
