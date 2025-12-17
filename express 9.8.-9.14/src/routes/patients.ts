import express, { Request, Response } from "express";
import patientService from "../services/patientService";
import { toNewPatientEntry } from "../utils";

const router = express.Router();

router.get("/", (_req: Request, res: Response) => {
  const patients = patientService.getNonSensitiveEntries();
  res.json(patients);
  // res.send('Fetching all diagnoses!');
});

router.get("/:id", (_req: Request, res: Response) => {
  const id = _req.params.id;
  console.log("🚀 ~ id:", id);

  const patient = patientService.getEntries().find((e) => e.id === id);

  if (!patient) {
    return res.status(404).json({ error: "Patient not found" });
  }

  return res.json(patient);
  // res.send('Fetching all diagnoses!');
});

router.post("/", (_req: Request, res: Response) => {
  try {
    const newPatientEntry = toNewPatientEntry(_req.body);

    const addedEntry = patientService.addPatient(newPatientEntry);
    res.status(201).json(addedEntry);
  } catch (error: unknown) {
    let errorMessage = "Something went wrong.";
    if (error instanceof Error) {
      errorMessage += " Error: " + error.message;
    }
    res.status(400).send(errorMessage);
  }
});

export default router;
