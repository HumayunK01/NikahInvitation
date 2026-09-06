import { Router, Request, Response } from "express";
import { query } from "../db.js";

const router = Router();

// POST /api/rsvps - Submit RSVP response
router.post("/", async (req: Request, res: Response) => {
  try {
    const { guest_name, family_side, attending, answers } = req.body;

    if (!guest_name || typeof guest_name !== "string" || !guest_name.trim()) {
      res.status(400).json({
        success: false,
        error: "Guest name is required.",
      });
      return;
    }

    const ip =
      (req.headers["x-forwarded-for"] as string)?.split(",")[0].trim() ||
      req.socket.remoteAddress ||
      null;
    const userAgent = req.headers["user-agent"] || null;

    const result = await query(
      `
      INSERT INTO rsvp_submissions (guest_name, family_side, attending, answers, ip_address, user_agent)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING id, guest_name, family_side, attending, submitted_at
    `,
      [
        guest_name.trim(),
        family_side || "unknown",
        attending || "yes",
        JSON.stringify(answers || {}),
        ip,
        userAgent,
      ]
    );

    res.status(201).json({
      success: true,
      data: result.rows[0],
      message: "RSVP response recorded successfully",
    });
  } catch (error) {
    console.error("Failed to save RSVP submission:", error);
    res.status(500).json({
      success: false,
      error: "Failed to record RSVP response",
    });
  }
});

// GET /api/rsvps - List all RSVP submissions with stats
router.get("/", async (req: Request, res: Response) => {
  try {
    const submissionsRes = await query(
      `SELECT id, guest_name, family_side, attending, answers, submitted_at 
       FROM rsvp_submissions 
       ORDER BY submitted_at DESC`
    );

    // Calculate quick statistics
    const total = submissionsRes.rows.length;
    const attendingCount = submissionsRes.rows.filter((r) => r.attending === "yes").length;
    const afarCount = submissionsRes.rows.filter((r) => r.attending === "no").length;
    const brideSideCount = submissionsRes.rows.filter((r) => r.family_side === "bride").length;
    const groomSideCount = submissionsRes.rows.filter((r) => r.family_side === "groom").length;
    const bothCount = submissionsRes.rows.filter((r) => r.family_side === "both").length;

    res.json({
      success: true,
      stats: {
        total,
        attending: attendingCount,
        notAttending: afarCount,
        brideSide: brideSideCount,
        groomSide: groomSideCount,
        bothSides: bothCount,
      },
      data: submissionsRes.rows,
    });
  } catch (error) {
    console.error("Failed to retrieve RSVPs:", error);
    res.status(500).json({
      success: false,
      error: "Failed to retrieve RSVPs",
    });
  }
});

export default router;
