// import { Patient, PatientFormValues } from "../types";
import { Patient, PatientFormValues } from "../typesfull";
import { apiBaseUrl } from "../constants";

const getAll = async (): Promise<Patient[]> => {
  const response = await fetch(`${apiBaseUrl}/patients`);
  if (!response.ok) {
    throw new Error(`Failed to fetch patients: ${response.statusText}`);
  }
  return (await response.json()) as Patient[];
};

const getById = async (id: string): Promise<Patient> => {
  const response = await fetch(`${apiBaseUrl}/patients/${id}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch patient ${id}: ${response.statusText}`);
  }
  return (await response.json()) as Patient;
};

const create = async (object: PatientFormValues): Promise<Patient> => {
  const response = await fetch(`${apiBaseUrl}/patients`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(object),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Failed to create patient: ${errText}`);
  }

  return (await response.json()) as Patient;
};

export default {
  getAll,
  getById,
  create,
};
