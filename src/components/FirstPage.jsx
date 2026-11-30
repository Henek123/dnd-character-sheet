import CharacterHeader from "./CharacterHeader";
import AbilitiesColumn from "./AbilitiesColumn";
import CombatColumn from "./CombatColumn";
import CharacterTraitsColumn from "./CharacterTraitsColumn";

export default function FirstPage({ values, onFieldChange, onBonusChange, onBonusBlur, derived, abilityBonuses }) {
  return (
    <section className="first-page">
      <CharacterHeader values={values} onFieldChange={onFieldChange} />
      <div className="container main-stats">
        <AbilitiesColumn values={values} onFieldChange={onFieldChange} onBonusChange={onBonusChange} onBonusBlur={onBonusBlur} derived={derived} abilityBonuses={abilityBonuses} />
        <CombatColumn values={values} onFieldChange={onFieldChange} />
        <CharacterTraitsColumn values={values} onFieldChange={onFieldChange} />
      </div>
    </section>
  );
}
