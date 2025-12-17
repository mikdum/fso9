import Total from "./Total";
import Header from "./Header";
import Content from "./Content";

import coursePartsData from "../data/courseParts";
import type { CoursePart } from "./types";

const App = () => {
  const courseName = "Half Stack application development";
  const courseParts: CoursePart[] = coursePartsData as CoursePart[];

  const totalExercises = courseParts.reduce(
    (sum, part) => sum + part.exerciseCount,
    0,
  );

  return (
    <div>
      <Header courseName={courseName} />
      {courseParts.map((e) => (
        <Content key={e.name} courseParts={e} />
      ))}
      <Total totalExercises={totalExercises} />
    </div>
  );
};

export default App;
