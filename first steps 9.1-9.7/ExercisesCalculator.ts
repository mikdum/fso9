// const parseArguments = (args: string[]): number[] => {
//   if (args.length < 4) throw new Error("Not enough arguments");
//   const [, , ...exersises] = args;
//   console.log("🚀 ~ parseArguments ~ exersises:", exersises);

//   const values: Array<number> = [];
//   if (exersises && exersises.length > 1) {
//     for (const value of exersises) {
//       const numberValue = Number(value);
//       if (!isNaN(numberValue)) {
//         values.push(numberValue);
//       } else {
//         throw new Error("Provided values were not numbers!");
//       }
//     }
//   } else {
//     throw new Error("Provided values less then waited!");
//   }

//   return values;
// };

interface ResultValues {
  periodLength: number;
  trainingDays: number;
  success: boolean;
  rating: number;
  ratingDescription: string;
  target: number;
  average: number;
}

const calculateExercises = (target: number, values: number[]): ResultValues => {
  let rating = 1;
  let ratingDescription = "you could be better";

  //   const [target, ...rest] = values;
  let sum = 0;
  values.forEach((num) => {
    sum += num;
  });
  const average = sum / values.length;
  const success = average >= (target ?? 0);

  if (average > 1.5) {
    rating = 2;
    ratingDescription = "not too bad but could be better";
  }
  if (average > 2) {
    rating = 3;
    ratingDescription = "you did grate";
  }

  const result: ResultValues = {
    periodLength: values.length,
    trainingDays: values.filter((e) => e > 0).length,
    success,
    rating,
    ratingDescription,
    target: target ?? 0,
    average,
  };
  return result;
};
// const values = parseArguments(process.argv);
// console.log(calculateExercises(values));
export default { calculateExercises };
