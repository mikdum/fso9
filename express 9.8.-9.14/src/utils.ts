import { z } from "zod";
// import { Gender, NewPatient  } from "./types";
import { Gender, NewPatient } from "./typesfull";

const newEntrySchema = z.object({
  name: z.string(),
  dateOfBirth: z.string(),
  gender: z.nativeEnum(Gender),
  ssn: z.string(),
  occupation: z.string(),
  entries: z.array(z.any()),
});

export const toNewPatientEntry = (object: unknown): NewPatient => {
  const parsed = newEntrySchema.parse(object);
  return { ...parsed, entries: parsed.entries ?? [] };
};
