import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { connectToDatabase } from "@/lib/mongodb";
import User from "@/models/User";

const JWT_SECRET = process.env.JWT_SECRET || "dev_secret_change_me";
const JWT_EXPIRES_IN = "7d";

export const dynamic = "force-dynamic";

export async function POST(request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return Response.json({ success: false, error: "Email and password are required" }, { status: 400 });
    }

    await connectToDatabase();

    const user = await User.findOne({ email });
    if (!user) {
      return Response.json({ success: false, error: "Invalid credentials" }, { status: 401 });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return Response.json({ success: false, error: "Invalid credentials" }, { status: 401 });
    }

    const token = jwt.sign({ sub: user._id.toString(), email: user.email }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });

    const response = Response.json({ 
      success: true, 
      user: { id: user._id, name: user.name, email: user.email } 
    });
    
    response.headers.set(
      "Set-Cookie",
      `yummy_session=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=604800`
    );
    
    return response;
  } catch (error) {
    console.error("Login error:", error);
    return Response.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}







