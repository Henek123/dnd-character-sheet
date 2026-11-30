import { useState } from "react";
import CharacterDetailsPage from "./components/CharacterDetailsPage";
import FirstPage from "./components/FirstPage";
import SpellcastingPage from "./components/SpellcastingPage";
import {
  calculateSheet,
  getBonusBase,
  proficiencyBonusForClass,
  readSavedValues,
} from "./domain/characterSheet";
import "../style.css";

function App() {
  const [values, setValues] = useState(() => readSavedValues(window.localStorage));
  const [bonusDrafts, setBonusDrafts] = useState({});
  const { abilityBonuses, bonuses, passiveWis } = calculateSheet(values);
  const derived = { ...bonuses, passiveWis };

  function handleFieldChange(event) {
    const { id, type, checked, value, className } = event.target;
    if (!id) return;

    const fieldValue = type === "checkbox" ? checked : value;
    setValues((current) => {
      const next = { ...current, [id]: fieldValue };
      if (id === "class") {
        next.proficiency = String(proficiencyBonusForClass(value));
        window.localStorage.setItem("proficiency", next.proficiency);
      }

      if (
        className.split(/\s+/).includes("text-input")
        || className.split(/\s+/).includes("ability")
        || id.startsWith("spell-lvl-")
      ) {
        window.localStorage.setItem(id, value);
      } else if (type === "checkbox" && (
        className.split(/\s+/).includes("skill")
        || className.split(/\s+/).includes("saves")
        || className.split(/\s+/).some((name) => name.startsWith("prepared-"))
      )) {
        if (checked) window.localStorage.setItem(id, "true");
        else window.localStorage.removeItem(id);
      }
      return next;
    });
  }

  function handleBonusChange(event) {
    const { id, value } = event.target;
    setBonusDrafts((drafts) => ({ ...drafts, [id]: value }));
  }

  function handleBonusBlur(event) {
    const { id } = event.target;
    const base = getBonusBase(values, id);
    if (base === null) return;

    const draft = bonusDrafts[id];
    const userBonus = Number(draft) - base;
    const key = `${id}-user`;
    setValues((current) => {
      const next = { ...current };
      if (Number(draft) > Math.abs(base) && userBonus >= 1) {
        next[key] = String(userBonus);
        window.localStorage.setItem(key, String(userBonus));
      } else {
        delete next[key];
        window.localStorage.removeItem(key);
      }
      return next;
    });
    setBonusDrafts((drafts) => {
      const next = { ...drafts };
      delete next[id];
      return next;
    });
  }

  return (
    <main>
      <FirstPage
        values={values}
        onFieldChange={handleFieldChange}
        onBonusChange={handleBonusChange}
        onBonusBlur={handleBonusBlur}
        derived={derived}
        abilityBonuses={abilityBonuses}
      />
      <CharacterDetailsPage values={values} onFieldChange={handleFieldChange} />
      <SpellcastingPage values={values} onFieldChange={handleFieldChange} />
    </main>
  );
}

export default App;
