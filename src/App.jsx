import Calendar from "./Calendar";
import { data } from "./data";

export default function App() {
  return (
    <Calendar
      theme="enag"
      offset={1}
      data={data}
      title="ENAG · Calendrier de l’Avent du leadership"
      subtitle="Chaque jour, la carte du jour s’ouvre toute seule avec un nouveau mot de leadership."
      brand="ENAG · Former l’état d’esprit, bâtir l’avenir"
    />
  );
}
