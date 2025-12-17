const calculateBmi = (height: number, weight: number): string => {
  const heightm = height / 100;
  const bmi = weight / (heightm * heightm);

  let category = "";
  switch (true) {
    case bmi < 16.0:
      category = "Underweight (Severe thinness)";
      break;
    case bmi < 17.0:
      category = "Underweight (Moderate thinness)";
      break;
    case bmi < 18.5:
      category = "Underweight (Mild thinness)";
      break;
    case bmi < 25.0:
      category = "Normal range";
      break;
    case bmi < 30.0:
      category = "Overweight (Pre-obese)";
      break;
    case bmi < 35.0:
      category = "Obese (Class I)";
      break;
    case bmi < 40.0:
      category = "Obese (Class II)";
      break;
    default:
      category = "Obese (Class III)";
      break;
  }

  return category;
};

interface MultiplyValues {
  value1: number;
  value2: number;
}

const parseArgumentsBMI = (args: string[]): MultiplyValues => {
  if (args.length < 4) throw new Error("Not enough arguments");
  if (args.length > 4) throw new Error("Too many arguments");

  if (!isNaN(Number(args[2])) && !isNaN(Number(args[3]))) {
    return {
      value1: Number(args[2]),
      value2: Number(args[3]),
    };
  } else {
    throw new Error("Provided values were not numbers!");
  }
};

//   const multiplyValues =parseArgumentsBMI(process.argv)

// console.log(calculateBmi(multiplyValues.value1, multiplyValues.value2))

export default { calculateBmi, parseArgumentsBMI };
