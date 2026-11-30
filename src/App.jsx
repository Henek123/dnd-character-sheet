import { useRef, useState } from "react";
import "./styles/global.css";
import "./styles/app.css";
import "./styles/sheet.css";
import FirstPage from "./components/FirstPage";
import CharacterDetailsPage from "./components/CharacterDetailsPage";
import Footer from "./components/Footer";
import SpellcastingPage from "./components/SpellcastingPage";
import {
  calculateSheet,
  getBonusBase,
  proficiencyBonusForClass,
  readSavedValues,
} from "./domain/characterSheet";

const themeStorageKey = "dnd-character-sheet-theme";
const tabs = [
  { id: "character", label: "Character" },
  { id: "details", label: "Character details" },
  { id: "spellcasting", label: "Spellcasting" },
];

function App() {
  const [values, setValues] = useState(() => readSavedValues(window.localStorage));
  const [activeTab, setActiveTab] = useState("character");
  const tabRefs = useRef([]);
  const [theme, setTheme] = useState(() => {
    const savedTheme = window.localStorage.getItem(themeStorageKey);
    return savedTheme === "dark" ? "dark" : "light";
  });
  const [bonusDrafts, setBonusDrafts] = useState({});
  const { abilityBonuses, bonuses, passiveWis } = calculateSheet(values);
  const derived = { ...bonuses, passiveWis };

  function handleTabKeyDown(event, index) {
    let nextIndex;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
    else if (event.key === "ArrowLeft") nextIndex = (index + tabs.length - 1) % tabs.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = tabs.length - 1;
    else return;

    event.preventDefault();
    setActiveTab(tabs[nextIndex].id);
    tabRefs.current[nextIndex].focus();
  }

  function toggleTheme() {
    const nextTheme = theme === "light" ? "dark" : "light";
    window.localStorage.setItem(themeStorageKey, nextTheme);
    setTheme(nextTheme);
  }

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
    <div className="app" data-theme={theme}>
      <header className="app-header">
        <div className="app-header-content">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true">D&amp;D</span>
            <h1>Character Sheet</h1>
          </div>
          <button type="button" className="theme-toggle" onClick={toggleTheme}>
            {theme === "light" ? "Dark mode" : "Light mode"}
          </button>
        </div>
      </header>
      <main>
        <div className="sheet-tabs" role="tablist" aria-label="Character sheet pages">
          {tabs.map((tab, index) => (
            <button
              key={tab.id}
              ref={(element) => { tabRefs.current[index] = element; }}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-controls={`panel-${tab.id}`}
              aria-selected={activeTab === tab.id}
              tabIndex={activeTab === tab.id ? 0 : -1}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div role="tabpanel" id="panel-character" aria-labelledby="tab-character" hidden={activeTab !== "character"}>
          <FirstPage
            values={values}
            onFieldChange={handleFieldChange}
            onBonusChange={handleBonusChange}
            onBonusBlur={handleBonusBlur}
            derived={derived}
            abilityBonuses={abilityBonuses}
          />
        </div>
        <div role="tabpanel" id="panel-details" aria-labelledby="tab-details" hidden={activeTab !== "details"}>
          <CharacterDetailsPage values={values} onFieldChange={handleFieldChange} />
        </div>
        <div role="tabpanel" id="panel-spellcasting" aria-labelledby="tab-spellcasting" hidden={activeTab !== "spellcasting"}>
          <SpellcastingPage values={values} onFieldChange={handleFieldChange} />
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
