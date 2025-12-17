import patientsData from "../../data/patients-full";
// import { Patient, NewPatient, NonSensitivePatient  } from "../types";
import { Patient, NewPatient, NonSensitivePatient } from "../typesfull";
import { v1 as uuid } from "uuid";
const patients: Patient[] = patientsData;

const getEntries = () => {
  return patients;
};
const getNonSensitiveEntries = (): NonSensitivePatient[] =>
  patients.map(({ id, name, dateOfBirth, gender, occupation }) => ({
    id,
    name,
    dateOfBirth,
    gender,
    occupation,
  }));

const addPatient = (entry: NewPatient): Patient => {
  const newPatient: Patient = {
    id: uuid(),
    ...entry,
    entries: entry.entries ?? [],
  };
  patients.push(newPatient);
  return newPatient;
};

export default { getEntries, getNonSensitiveEntries, addPatient };
