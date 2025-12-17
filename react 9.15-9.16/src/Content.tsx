import type { CoursePart } from "./types";

type ContentProps = {
  courseParts: CoursePart;
};

const Content = ({ courseParts }: ContentProps) => {
  const switchdetalies = (part: CoursePart) => {
    switch (part.kind) {
      case "basic":
        return <div>{part.description}</div>;
      case "group":
        return <div>project exercises {part.groupProjectCount}</div>;
      case "background":
        return (
          <div>
            <div>{part.description}</div>
            <div>submit to {part.backgroundMaterial}</div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div>
      <h3 style={{ marginBottom: 0 }}>
        {courseParts.name} {courseParts.exerciseCount}
      </h3>
      {switchdetalies(courseParts)}
    </div>
  );
};

export default Content;
