import { pool } from "./db.js";

interface QuestionSeed {
  slug: string;
  step_number: number;
  eyebrow_en: string;
  eyebrow_ur: string;
  title_en: string;
  title_ur: string;
  subtitle_en?: string;
  subtitle_ur?: string;
  placeholder_en?: string;
  placeholder_ur?: string;
  error_message_en?: string;
  error_message_ur?: string;
  type: string;
  required: boolean;
  order_num: number;
  options?: Array<{
    option_key: string;
    label_en: string;
    label_ur: string;
    subtitle_en?: string;
    subtitle_ur?: string;
    icon?: string;
    order_num: number;
  }>;
}

const DEFAULT_QUESTIONS: QuestionSeed[] = [
  {
    slug: "family_side",
    step_number: 1,
    eyebrow_en: "STEP 1 OF 3",
    eyebrow_ur: "پہلا مرحلہ",
    title_en: "Which side of the family are you celebrating with?",
    title_ur: "آپ کس فریق کی جانب سے شرکت فرما رہے ہیں؟",
    type: "single_choice",
    required: true,
    order_num: 1,
    options: [
      {
        option_key: "bride",
        label_en: "Bride's Side",
        label_ur: "دلہن کی جانب سے",
        subtitle_en: "Shaikh Family",
        subtitle_ur: "شیخ فیملی",
        icon: "/assets/bride.webp",
        order_num: 1,
      },
      {
        option_key: "groom",
        label_en: "Groom's Side",
        label_ur: "دولہا کی جانب سے",
        subtitle_en: "Beg Family",
        subtitle_ur: "بیگ فیملی",
        icon: "/assets/groom.webp",
        order_num: 2,
      },
      {
        option_key: "both",
        label_en: "Both / Dear Friends",
        label_ur: "مشترکہ / مخلص احباب",
        subtitle_en: "Blessing both families",
        subtitle_ur: "دونوں خاندانوں کے لیے دعائیں",
        icon: "/assets/friends.webp",
        order_num: 3,
      },
    ],
  },
  {
    slug: "attending",
    step_number: 2,
    eyebrow_en: "STEP 2 OF 3",
    eyebrow_ur: "دوسرا مرحلہ",
    title_en: "Will you be gracing us with your presence?",
    title_ur: "کیا آپ اپنی پرخلوص شرکت سے نوازیں گے؟",
    type: "single_choice",
    required: true,
    order_num: 2,
    options: [
      {
        option_key: "yes",
        label_en: "Insha'Allah, Joyfully Attending",
        label_ur: "ان شاء اللہ، باخوشی شرکت کریں گے",
        subtitle_en: "We will be there to celebrate with you",
        subtitle_ur: "ہم آپ کی خوشیوں میں ضرور شریک ہوں گے",
        icon: "/assets/dua.webp",
        order_num: 1,
      },
      {
        option_key: "no",
        label_en: "Warm Wishes from Afar",
        label_ur: "دور سے دلی دعائیں",
        subtitle_en: "Unable to attend, but keeping you in our Duas",
        subtitle_ur: "شرکت سے معذور، مگر دل سے دعاؤں میں یاد رکھیں گے",
        icon: "/assets/afar.webp",
        order_num: 2,
      },
    ],
  },
  {
    slug: "guest_name",
    step_number: 3,
    eyebrow_en: "STEP 3 OF 3",
    eyebrow_ur: "تیسرا مرحلہ",
    title_en: "May we have your name?",
    title_ur: "کیا ہم آپ کا گرامی قدر نام جان سکتے ہیں؟",
    subtitle_en: "So we can reserve your seat and warmly welcome you",
    subtitle_ur: "تاکہ ہم آپ کے استقبال کی مناسب تیاری کر سکیں",
    placeholder_en: "Your Name (e.g. Tariq & Family)",
    placeholder_ur: "آپ کا نام (مثلاً طارق بمعہ اہل خانہ)",
    error_message_en: "Please enter your name to proceed",
    error_message_ur: "برائے کرم آگے بڑھنے کے لیے اپنا نام درج فرمائیں",
    type: "text",
    required: true,
    order_num: 3,
    options: [],
  },
];

export async function seedQuestions() {
  console.log("Seeding questions into PostgreSQL...");
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    for (const q of DEFAULT_QUESTIONS) {
      const qRes = await client.query(
        `
        INSERT INTO questions (
          slug, step_number, eyebrow_en, eyebrow_ur, title_en, title_ur,
          subtitle_en, subtitle_ur, placeholder_en, placeholder_ur,
          error_message_en, error_message_ur, type, required, order_num, is_active
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, true)
        ON CONFLICT (slug) DO UPDATE SET
          step_number = EXCLUDED.step_number,
          eyebrow_en = EXCLUDED.eyebrow_en,
          eyebrow_ur = EXCLUDED.eyebrow_ur,
          title_en = EXCLUDED.title_en,
          title_ur = EXCLUDED.title_ur,
          subtitle_en = EXCLUDED.subtitle_en,
          subtitle_ur = EXCLUDED.subtitle_ur,
          placeholder_en = EXCLUDED.placeholder_en,
          placeholder_ur = EXCLUDED.placeholder_ur,
          error_message_en = EXCLUDED.error_message_en,
          error_message_ur = EXCLUDED.error_message_ur,
          type = EXCLUDED.type,
          required = EXCLUDED.required,
          order_num = EXCLUDED.order_num
        RETURNING id
      `,
        [
          q.slug,
          q.step_number,
          q.eyebrow_en,
          q.eyebrow_ur,
          q.title_en,
          q.title_ur,
          q.subtitle_en || null,
          q.subtitle_ur || null,
          q.placeholder_en || null,
          q.placeholder_ur || null,
          q.error_message_en || null,
          q.error_message_ur || null,
          q.type,
          q.required,
          q.order_num,
        ]
      );

      const questionId = qRes.rows[0].id;

      if (q.options && q.options.length > 0) {
        for (const opt of q.options) {
          await client.query(
            `
            INSERT INTO question_options (
              question_id, option_key, label_en, label_ur,
              subtitle_en, subtitle_ur, icon, order_num
            )
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
            ON CONFLICT (question_id, option_key) DO UPDATE SET
              label_en = EXCLUDED.label_en,
              label_ur = EXCLUDED.label_ur,
              subtitle_en = EXCLUDED.subtitle_en,
              subtitle_ur = EXCLUDED.subtitle_ur,
              icon = EXCLUDED.icon,
              order_num = EXCLUDED.order_num
          `,
            [
              questionId,
              opt.option_key,
              opt.label_en,
              opt.label_ur,
              opt.subtitle_en || null,
              opt.subtitle_ur || null,
              opt.icon || null,
              opt.order_num,
            ]
          );
        }
      }
    }

    await client.query("COMMIT");
    console.log("Questions and options seeded successfully.");
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("Error seeding questions:", error);
    throw error;
  } finally {
    client.release();
  }
}

// If run directly
if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith("seed.ts")) {
  seedQuestions()
    .then(() => process.exit(0))
    .catch(() => process.exit(1));
}
