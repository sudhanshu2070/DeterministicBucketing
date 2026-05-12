import { Router } from "express";
import { z } from "zod";
import db from "../db/sqlite";
import { assignVariant } from "../services/assignment.service";

const router = Router();

router.get("/", (req, res) => {
  const schema = z.object({
    user_id: z.string().min(1)
  });

  const result = schema.safeParse(req.query);

  if (!result.success) {
    return res.status(400).json({
      error: "user_id is required"
    });
  }

  const { user_id } = result.data;

  const existing = db
    .prepare("SELECT variant FROM assignments WHERE user_id = ?")
    .get(user_id) as any;

  if (existing) {
    return res.json({
      experiment: "homepage_button_test",
      user_id,
      variant: existing.variant
    });
  }

  const variant = assignVariant(user_id);

  db.prepare(
    "INSERT INTO assignments (user_id, variant) VALUES (?, ?)"
  ).run(user_id, variant);

  return res.json({
    experiment: "homepage_button_test",
    user_id,
    variant
  });
});

export default router;