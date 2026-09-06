import { Router, Request, Response } from "express";
import { query } from "../db.js";

const router = Router();

export interface QuestionDTO {
  id: number;
  slug: string;
  step_number: number;
  eyebrow_en: string;
  eyebrow_ur: string;
  title_en: string;
  title_ur: string;
  subtitle_en: string | null;
  subtitle_ur: string | null;
  placeholder_en: string | null;
  placeholder_ur: string | null;
  error_message_en: string | null;
  error_message_ur: string | null;
  type: string;
  required: boolean;
  order_num: number;
  options: Array<{
    id: number;
    option_key: string;
    label_en: string;
    label_ur: string;
    subtitle_en: string | null;
    subtitle_ur: string | null;
    icon: string | null;
    order_num: number;
  }>;
}

// GET /api/questions - List all active questions with their options
router.get("/", async (req: Request, res: Response) => {
  try {
    const questionsRes = await query(
      `SELECT * FROM questions WHERE is_active = true ORDER BY order_num ASC`
    );

    const questions: QuestionDTO[] = [];

    for (const q of questionsRes.rows) {
      const optionsRes = await query(
        `SELECT * FROM question_options WHERE question_id = $1 ORDER BY order_num ASC`,
        [q.id]
      );

      questions.push({
        id: q.id,
        slug: q.slug,
        step_number: q.step_number,
        eyebrow_en: q.eyebrow_en,
        eyebrow_ur: q.eyebrow_ur,
        title_en: q.title_en,
        title_ur: q.title_ur,
        subtitle_en: q.subtitle_en,
        subtitle_ur: q.subtitle_ur,
        placeholder_en: q.placeholder_en,
        placeholder_ur: q.placeholder_ur,
        error_message_en: q.error_message_en,
        error_message_ur: q.error_message_ur,
        type: q.type,
        required: q.required,
        order_num: q.order_num,
        options: optionsRes.rows.map((opt) => ({
          id: opt.id,
          option_key: opt.option_key,
          label_en: opt.label_en,
          label_ur: opt.label_ur,
          subtitle_en: opt.subtitle_en,
          subtitle_ur: opt.subtitle_ur,
          icon: opt.icon,
          order_num: opt.order_num,
        })),
      });
    }

    res.json({
      success: true,
      data: questions,
    });
  } catch (error) {
    console.error("Failed to fetch questions:", error);
    res.status(500).json({
      success: false,
      error: "Failed to retrieve questions from database",
    });
  }
});

export default router;
