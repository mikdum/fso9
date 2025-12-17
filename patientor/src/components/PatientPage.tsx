import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  Box,
  Typography,
  CircularProgress,
  Paper,
  Stack,
  Chip,
} from "@mui/material";
import MaleIcon from "@mui/icons-material/Male";
import FemaleIcon from "@mui/icons-material/Female";
import TransgenderIcon from "@mui/icons-material/Transgender";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import WorkIcon from "@mui/icons-material/Work";
import FavoriteIcon from "@mui/icons-material/Favorite";
import MedicalInformationIcon from "@mui/icons-material/MedicalInformation";
import {
  Patient,
  Gender,
  Entry,
  Hospital,
  OccupationalHealthcare,
  HealthCheck,
} from "../typesfull";
import patientService from "../services/patients";

const GenderIcon = ({ gender }: { gender: Gender }) => {
  if (gender === Gender.Male) return <MaleIcon fontSize="inherit" />;
  if (gender === Gender.Female) return <FemaleIcon fontSize="inherit" />;
  return <TransgenderIcon fontSize="inherit" />;
};

const TypeIcon = ({ type }: { type: Entry["type"] }) => {
  switch (type) {
    case "Hospital":
      return <LocalHospitalIcon fontSize="small" />;
    case "OccupationalHealthcare":
      return <WorkIcon fontSize="small" />;
    case "HealthCheck":
      return <MedicalInformationIcon fontSize="small" />;
    default:
      return null;
  }
};

const EntryHeader = ({ entry }: { entry: Entry }) => (
  <Stack direction="row" spacing={1} alignItems="center">
    <Typography variant="subtitle1">{entry.date}</Typography>
    <TypeIcon type={entry.type} />
    {"employerName" in entry && entry.employerName && (
      <Chip size="small" label={entry.employerName} />
    )}
  </Stack>
);

const getHealthColor = (rating: number) => {
  switch (rating) {
    case 0:
      return "green";
    case 1:
      return "yellow";
    case 2:
      return "orange";
    case 3:
      return "red";
    default:
      return "gray";
  }
};
const HealthCheckBlock = ({ entry }: { entry: HealthCheck }) => (
  <Box border={1} borderRadius={2} padding={1} marginBottom={1}>
    <EntryHeader entry={entry} />
    <Typography variant="body2" sx={{ fontStyle: "italic" }}>
      {entry.description}
    </Typography>
    <Box sx={{ color: getHealthColor(entry.healthCheckRating), fontSize: 24 }}>
      <FavoriteIcon fontSize="inherit" />
    </Box>
    <Typography variant="caption">diagnosed by {entry.specialist}</Typography>
  </Box>
);

const HospitalBlock = ({ entry }: { entry: Hospital }) => (
  <Box border={1} borderRadius={2} padding={1} marginBottom={1}>
    <EntryHeader entry={entry} />
    <Typography variant="body2" sx={{ fontStyle: "italic" }}>
      {entry.description}
    </Typography>
    <Typography variant="caption">diagnosed by {entry.specialist}</Typography>
  </Box>
);
const OccupationalBlock = ({ entry }: { entry: OccupationalHealthcare }) => (
  <Box border={1} borderRadius={2} padding={1} marginBottom={1}>
    <EntryHeader entry={entry} />
    <Typography variant="body2" sx={{ fontStyle: "italic" }}>
      {entry.description}
    </Typography>
    <Typography variant="caption">diagnosed by {entry.specialist}</Typography>
  </Box>
);
const EntryCard: React.FC<{ entry: Entry }> = ({ entry }) => {
  console.log("🚀 ~ EntryCard ~ entry:", entry);

  switch (entry.type) {
    case "Hospital":
      return <HospitalBlock entry={entry} />;
    case "HealthCheck":
      return <HealthCheckBlock entry={entry} />;
    case "OccupationalHealthcare":
      return <OccupationalBlock entry={entry} />;
    default:
      return null;
  }
};

const PatientPage = () => {
  const { id } = useParams<{ id: string }>();
  const [patient, setPatient] = useState<Patient>();

  useEffect(() => {
    const fetchPatient = async () => {
      if (!id) return;
      try {
        const data = await patientService.getById(id);
        setPatient(data);
      } catch (e) {
        console.error("Failed to fetch patient:", e);
      }
    };
    void fetchPatient();
  }, [id]);

  if (!patient)
    return (
      <Box>
        <CircularProgress />
      </Box>
    );

  return (
    <Box>
      <Typography variant="h4">
        {patient.name} <GenderIcon gender={patient.gender} />
      </Typography>

      <Typography>ssn: {patient.ssn}</Typography>
      <Typography>occupation: {patient.occupation}</Typography>
      <b> entries</b>
      {patient.entries.map((e) => (
        <EntryCard key={e.id} entry={e} />
      ))}
    </Box>
  );
};

export default PatientPage;
