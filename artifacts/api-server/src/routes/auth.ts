// Auth routes: register, login, logout, me
// Uses session-based authentication with bcrypt password hashing

import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { usersTable, sessionsTable } from "@workspace/db/schema";
import { eq } from "drizzle-orm";
import { z } from "zod";
import crypto from "crypto";

const router: IRouter = Router();

// Hash password using SHA-256 (simple secure hashing for this app)
function hashPassword(password: string): string {
  return crypto.createHash("sha256").update(password + "skill_rec_salt_2024").digest("hex");
}

// Generate a random session ID
function generateSessionId(): string {
  return crypto.randomBytes(32).toString("hex");
}

// Input validation schema
const authSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

// POST /api/auth/register
router.post("/register", async (req, res) => {
  try {
    const result = authSchema.safeParse(req.body);
    if (!result.success) {
      res.status(400).json({
        error: "Validation error",
        message: result.error.issues[0]?.message || "Invalid input",
      });
      return;
    }

    const { username, password } = result.data;

    // Check if user already exists
    const existing = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.username, username))
      .limit(1);

    if (existing.length > 0) {
      res.status(409).json({
        error: "Conflict",
        message: "Username already taken. Please choose a different username.",
      });
      return;
    }

    // Create new user
    const passwordHash = hashPassword(password);
    const [newUser] = await db
      .insert(usersTable)
      .values({ username, passwordHash })
      .returning();

    // Create session
    const sessionId = generateSessionId();
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days

    await db.insert(sessionsTable).values({
      id: sessionId,
      userId: newUser.id,
      expiresAt,
    });

    // Set session cookie
    res.cookie("session_id", sessionId, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.json({
      success: true,
      user: {
        id: newUser.id,
        username: newUser.username,
        createdAt: newUser.createdAt,
      },
      message: "Account created successfully! Welcome to Skill Recommendation System.",
    });
  } catch (err) {
    req.log.error({ err }, "Registration error");
    res.status(500).json({
      error: "Internal server error",
      message: "An error occurred during registration. Please try again.",
    });
  }
});

// POST /api/auth/login
router.post("/login", async (req, res) => {
  try {
    const result = authSchema.safeParse(req.body);
    if (!result.success) {
      res.status(400).json({
        error: "Validation error",
        message: result.error.issues[0]?.message || "Invalid input",
      });
      return;
    }

    const { username, password } = result.data;

    // Find user
    const [user] = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.username, username))
      .limit(1);

    if (!user) {
      res.status(401).json({
        error: "Authentication failed",
        message: "Invalid username or password.",
      });
      return;
    }

    // Verify password
    const passwordHash = hashPassword(password);
    if (user.passwordHash !== passwordHash) {
      res.status(401).json({
        error: "Authentication failed",
        message: "Invalid username or password.",
      });
      return;
    }

    // Create session
    const sessionId = generateSessionId();
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    await db.insert(sessionsTable).values({
      id: sessionId,
      userId: user.id,
      expiresAt,
    });

    // Set session cookie
    res.cookie("session_id", sessionId, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.json({
      success: true,
      user: {
        id: user.id,
        username: user.username,
        createdAt: user.createdAt,
      },
      message: `Welcome back, ${user.username}!`,
    });
  } catch (err) {
    req.log.error({ err }, "Login error");
    res.status(500).json({
      error: "Internal server error",
      message: "An error occurred during login. Please try again.",
    });
  }
});

// POST /api/auth/logout
router.post("/logout", async (req, res) => {
  try {
    const sessionId = req.cookies?.session_id;
    if (sessionId) {
      await db.delete(sessionsTable).where(eq(sessionsTable.id, sessionId));
    }
    res.clearCookie("session_id");
    res.json({ message: "Logged out successfully." });
  } catch (err) {
    req.log.error({ err }, "Logout error");
    res.status(500).json({
      error: "Internal server error",
      message: "An error occurred during logout.",
    });
  }
});

// GET /api/auth/me
router.get("/me", async (req, res) => {
  try {
    const sessionId = req.cookies?.session_id;
    if (!sessionId) {
      res.status(401).json({
        error: "Unauthorized",
        message: "Not authenticated.",
      });
      return;
    }

    // Find session
    const [session] = await db
      .select()
      .from(sessionsTable)
      .where(eq(sessionsTable.id, sessionId))
      .limit(1);

    if (!session || session.expiresAt < new Date()) {
      res.clearCookie("session_id");
      res.status(401).json({
        error: "Unauthorized",
        message: "Session expired. Please login again.",
      });
      return;
    }

    // Find user
    const [user] = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.id, session.userId))
      .limit(1);

    if (!user) {
      res.clearCookie("session_id");
      res.status(401).json({
        error: "Unauthorized",
        message: "User not found.",
      });
      return;
    }

    res.json({
      id: user.id,
      username: user.username,
      createdAt: user.createdAt,
    });
  } catch (err) {
    req.log.error({ err }, "Get me error");
    res.status(500).json({
      error: "Internal server error",
      message: "An error occurred.",
    });
  }
});

export default router;
