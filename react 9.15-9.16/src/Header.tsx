interface WelcomeProps {
  courseName: string;
}

const Header = (props: WelcomeProps) => {
  return (
    <div>
      <h1>{props.courseName}</h1>
    </div>
  );
};

export default Header;
