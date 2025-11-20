import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

const JWT_SECRET = process.env.JWT_SECRET || "dev_secret_change_me";

export async function getToken() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("yummy_session")?.value;
    return token;
  } catch (error) {
    console.error("Error getting token:", error);
    return null;
  }
}

export async function verifyToken() {
  try {
    const token = await getToken();
    if (!token) return null;

    const decoded = jwt.verify(token, JWT_SECRET);
    return decoded;
  } catch (error) {
    console.error("Token verification failed:", error);
    return null;
  }
}

export async function getCurrentUser() {
  try {
    const decoded = await verifyToken();
    if (!decoded) return null;

    return {
      id: decoded.sub,
      email: decoded.email,
    };
  } catch (error) {
    console.error("Error getting current user:", error);
    return null;
  }
}




