import type { DiaryEntry } from "./types";
import { Weather, Visibility } from "./types";
import { useState } from "react";

interface Props {
  onSubmit: (values: DiaryEntry) => void;
  id: number;
}

function NewEntry({ onSubmit, id }: Props) {
  const [date, setDate] = useState<string>("");
  const [comment, setComment] = useState<string>("");
  const [weather, setWeather] = useState<Weather>(Weather.sunny);
  const [visibility, setVisibility] = useState<Visibility>(Visibility.great);

  const addEntry = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    id += 1;
    onSubmit({ id, date, weather, visibility, comment });
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setDate(event.target.value);
  };

  return (
    <>
      <form onSubmit={addEntry}>
        <h1>Add new entry</h1>
        <div>
          <label>
            date: <input type="date" value={date} onChange={handleChange} />
          </label>
        </div>
        <div>
          <label>
            weather:
            {Object.values(Weather).map((w) => (
              <label key={w}>
                {w}
                <input
                  value={w}
                  type="radio"
                  name="weather"
                  checked={w === weather}
                  onChange={(e) => {
                    setWeather(e.target.value as unknown as Weather);
                  }}
                />{" "}
              </label>
            ))}
          </label>
        </div>
        <div>
          <label>
            visibility:
            {Object.values(Visibility).map((w) => (
              <label key={w}>
                {w}
                <input
                  value={w}
                  type="radio"
                  name="visibility"
                  checked={w === visibility}
                  onChange={(e) => {
                    setVisibility(e.target.value as unknown as Visibility);
                  }}
                />{" "}
              </label>
            ))}
          </label>
        </div>
        <div>
          <label>
            comment:{" "}
            <input
              type="text"
              value={comment}
              onChange={(e) => {
                setComment(e.target.value);
              }}
            />
          </label>
        </div>

        <button type="submit">Add</button>
      </form>
    </>
  );
}

export default NewEntry;
