interface WelcomeProps {
  totalExercises: number;
}
const Total = (props: WelcomeProps) => {
  console.log("🚀 ~ Total ~ props:", props);

  return (
    <div>
      <h2>Number of exercises {props.totalExercises}</h2>
    </div>
  );
};

export default Total;
