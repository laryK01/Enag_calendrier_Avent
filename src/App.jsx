import Calendar from "./Calendar";
import { data } from "./data";

export default function App() {
  return (
    <Calendar
      theme="enag"
      offset={1}
      data={data}
      title="Calendrier de l’Avent"
    />
  );
}
