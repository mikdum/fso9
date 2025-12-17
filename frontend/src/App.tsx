import { useState, useEffect } from "react";
import type { DiaryEntry } from "./types";
import NewEntry from "./NewEnty";
import Notification from "./Notification";

function App() {
  const [diaries, setDiaries] = useState<DiaryEntry[]>([]);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      const response = await fetch("http://localhost:3000/api/diaries");
      if (!response.ok) {
        throw new Error("Failed to fetch diaries");
      }
      const data: DiaryEntry[] = await response.json();
      // console.log("🚀 ~ load ~ data:", data);

      setDiaries(data);
    };

    load();
  }, []);

  // console.log("🚀 ~ App ~ diaries:", diaries);
  const onSubmit = async (values: DiaryEntry) => {
    try {
      const response = await fetch("http://localhost:3000/api/diaries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      console.log("🚀 ~ onSubmit ~ response:", response);
      if (!response.ok) {
        setMessage(response.statusText);
        //   throw new Error(`${response.statusText}`);
      } else {
        setDiaries((prev) => [...prev, values]);
      }
    } catch (error) {
      setMessage(error as string);
    }
  };
  return (
    <>
      <Notification message={message} setMessage={setMessage} />
      <NewEntry onSubmit={onSubmit} id={diaries.length} />
      <h1>Diary entries</h1>
      {diaries.map((e) => (
        <div key={e.id}>
          <h3> {e.date} </h3> <div>visibility: {e.visibility}</div>
          <div>weather: {e.weather}</div>
        </div>
      ))}
    </>
  );
}

export default App;
