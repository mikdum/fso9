import express from "express";
import diagnoseService from "../services/diagnoseService";
const router = express.Router();

router.get("/", (_req, res) => {
  const giagnoses = diagnoseService.getEntries();
  res.json(giagnoses).send(200);
  // res.send('Fetching all diagnoses!');
});

router.post("/", (_req, res) => {
  res.send("Saving a diagnose!");
});

export default router;
