import { useRef, useState } from "react";
import "./styles/global.css";
import "./styles/app.css";
import "./styles/sheet.css";
import FirstPage from "./components/FirstPage";
import CharacterDetailsPage from "./components/CharacterDetailsPage";
import Footer from "./components/Footer";
import SpellcastingPage from "./components/SpellcastingPage";
import useCharacterSheet from "./hooks/useCharacterSheet";

const themeStorageKey = "dnd-character-sheet-theme";
const tabs = [
  { id: "character", label: "Character" },
  { id: "details", label: "Character details" },
  { id: "spellcasting", label: "Spellcasting" },
];

function App() {
  const { values, derived, abilityBonuses, handleFieldChange, handleBonusChange, handleBonusBlur } = useCharacterSheet();
  const [activeTab, setActiveTab] = useState("character");
  const tabRefs = useRef([]);
  const [theme, setTheme] = useState(() => {
    const savedTheme = window.localStorage.getItem(themeStorageKey);
    return savedTheme === "dark" ? "dark" : "light";
  });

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

  return (
    <div className="app" data-theme={theme}>
      <header className="app-header">
        <div className="app-header-content">
          <div className="brand">
            <svg className="brand-mark" viewBox="0 0 64 64" aria-hidden="true">
              <path d="M32 3 57 17v30L32 61 7 47V17Z" />
              <path d="M32 3 19 24 7 17m50 0L45 24 32 3M7 47l12-23 13 37m25-14L45 24 32 61M19 24h26M7 47l25 14 25-14" />
            </svg>
            <h1><span className="brand-prefix">Dungeons &amp; Dragons </span>Character Sheet</h1>
          </div>
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
            title={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
          >
            {theme === "light" ? (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42m0-14.14-1.42 1.42M6.35 17.65l-1.42 1.42" />
              </svg>
            )}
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
