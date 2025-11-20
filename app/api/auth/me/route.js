import { verifyToken } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const decoded = await verifyToken();
    return Response.json({ authenticated: !!decoded });
  } catch (error) {
    console.error("Auth check error:", error);
    return Response.json({ authenticated: false });
  }
}







