import { NextRequest } from "next/server";
import { verifyToken } from "./jwt";

export async function getAuthUser(req: NextRequest): Promise<bigint | null> {
  const token = req.cookies.get("access_token")?.value;
  if (!token) return null;
  try {
    const payload = await verifyToken(token);
    return BigInt(payload.sub);
  } catch {
    return null;
  }
}
