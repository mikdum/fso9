import diagnoseData from "../../data/diagnoses";
import { DagnoseEntry } from "../types";

const diagnoses: DagnoseEntry[] = diagnoseData as DagnoseEntry[];

const getEntries = () => {
  return diagnoses;
};

const addDdiagnose = () => {
  return null;
};

export default {
  getEntries,
  addDdiagnose,
};
