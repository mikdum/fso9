import express from "express";
import bmiUtils from "./bmiCalculator";
import exercisesCalculator from "./ExercisesCalculator";

const { calculateBmi } = bmiUtils;
const { calculateExercises } = exercisesCalculator;

const app = express();
app.use(express.json());

app.get("/hello", (_req, res: { send: (arg0: string) => void }) => {
  res.send("Hello Full Stack!");
});
app.get("/bmi", (req, res) => {
  console.log("🚀 ~ req.query:", req.query);

  const { height, weight } = req.query;

  if (!height || isNaN(Number(height))) {
    return res.status(400).send({ error: "height is missing" });
  }
  if (!weight || isNaN(Number(weight))) {
    return res.status(400).send({ error: "weight is missing" });
  }

  console.log("🚀 ~ weight:", weight);

  const result = {
    weight,
    height,
    bmi: calculateBmi(Number(height), Number(weight)),
  };

  return res.send(result);
});

app.post("/exercises", (req, res) => {
  const { target, daily_exercises } = req.body;
  if (!target || !daily_exercises) {
    return res.status(400).send({ error: "parameters missing" });
  }

  var isAllNumbers: boolean = daily_exercises.every((element: any) => {
    return typeof element === "number";
  });
  if (!isAllNumbers || isNaN(Number(target))) {
    return res.status(400).send({ error: "malformatted parameters" });
  }

  const result = calculateExercises(target, daily_exercises);
  return res.json(result);
});

const PORT = 3003;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
