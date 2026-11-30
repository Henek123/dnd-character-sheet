export default function AbilitiesColumn({ values, onFieldChange, onBonusChange, onBonusBlur, derived, abilityBonuses }) {
  return (
    <div className="first-column">
                 <div className="flex-row-nowrap">
                   <div className="ability-score flex-col">
                     <div className="flex-col-nowrap">
                       <label htmlFor="strength">Strength</label>
                       <p className="ability-bonus" id="str-bonus">{abilityBonuses["str-bonus"]}</p>
                       <input type="number" id="strength" className="ability" defaultValue={values["strength"] ?? ""} onChange={onFieldChange} />
                     </div>
                     <div className="flex-col-nowrap">
                       <label htmlFor="dexterity">Dexterity</label>
                       <p className="ability-bonus" id="dex-bonus">{abilityBonuses["dex-bonus"]}</p>
                       <input type="number" id="dexterity" className="ability" defaultValue={values["dexterity"] ?? ""} onChange={onFieldChange} />
                     </div>
                     <div className="flex-col-nowrap">
                       <label htmlFor="constitution">Constitution</label>
                       <p className="ability-bonus" id="con-bonus">{abilityBonuses["con-bonus"]}</p>
                       <input type="number" id="constitution" className="ability" defaultValue={values["constitution"] ?? ""} onChange={onFieldChange} />
                     </div>
                     <div className="flex-col-nowrap">
                       <label htmlFor="wisdom">Wisdom</label>
                       <p className="ability-bonus" id="wis-bonus">{abilityBonuses["wis-bonus"]}</p>
                       <input type="number" id="wisdom" className="ability" defaultValue={values["wisdom"] ?? ""} onChange={onFieldChange} />
                     </div>
                     <div className="flex-col-nowrap">
                       <label htmlFor="inteligence">Inteligence</label>
                       <p className="ability-bonus" id="int-bonus">{abilityBonuses["int-bonus"]}</p>
                       <input type="number" id="inteligence" className="ability" defaultValue={values["inteligence"] ?? ""} onChange={onFieldChange} />
                     </div>
                     <div className="flex-col-nowrap">
                       <label htmlFor="charisma">Charisma</label>
                       <p className="ability-bonus" id="cha-bonus">{abilityBonuses["cha-bonus"]}</p>
                       <input type="number" id="charisma" className="ability" defaultValue={values["charisma"] ?? ""} onChange={onFieldChange} />
                     </div>
                   </div>
                   <div className="skill-container">
                     <div className="inspiration-container">
                       <input type="number" id="inspiration" className="text-input" defaultValue={values["inspiration"] ?? ""} onChange={onFieldChange} />
                       <label htmlFor="Inspiration">Inspiration</label>
                     </div>
                     <div className="proficiency-container">
                       <input type="number" id="proficiency" value={values.proficiency ?? ""} onChange={onFieldChange} />
                       <label htmlFor="proficiency">Proficiency Bonus</label>
                     </div>
                     <div className="saving-throws flex-col">
                       <div>
                         <input type="checkbox" id="save-str" className="saves" checked={Boolean(values["save-str"])} onChange={onFieldChange} />
                         <input type="number" className="saves-bonus" id="save-str-bonus" value={derived["save-str-bonus"] ?? ""} onChange={onBonusChange} onBlur={onBonusBlur} /><label htmlFor="save-str"> Strength</label>
                       </div>
                       <div>
                         <input type="checkbox" id="save-dex" className="saves" checked={Boolean(values["save-dex"])} onChange={onFieldChange} />
                         <input type="number" className="saves-bonus" id="save-dex-bonus" value={derived["save-dex-bonus"] ?? ""} onChange={onBonusChange} onBlur={onBonusBlur} />
                         <label htmlFor="save-dex">Dexterity</label>
                       </div>
                       <div>
                         <input type="checkbox" id="save-con" className="saves" checked={Boolean(values["save-con"])} onChange={onFieldChange} />
                         <input type="number" className="saves-bonus" id="save-con-bonus" value={derived["save-con-bonus"] ?? ""} onChange={onBonusChange} onBlur={onBonusBlur} />
                         <label htmlFor="save-str">Constitution</label>
                       </div>
                       <div>
                         <input type="checkbox" id="save-wis" className="saves" checked={Boolean(values["save-wis"])} onChange={onFieldChange} />
                         <input type="number" className="saves-bonus" id="save-wis-bonus" value={derived["save-wis-bonus"] ?? ""} onChange={onBonusChange} onBlur={onBonusBlur} />
                         <label htmlFor="save-wis">Wisdom</label>
                       </div>
                       <div>
                         <input type="checkbox" id="save-int" className="saves" checked={Boolean(values["save-int"])} onChange={onFieldChange} />
                         <input type="number" className="saves-bonus" id="save-int-bonus" value={derived["save-int-bonus"] ?? ""} onChange={onBonusChange} onBlur={onBonusBlur} />
                         <label htmlFor="save-int">Inteligence</label>
                       </div>
                       <div>
                         <input type="checkbox" id="save-cha" className="saves" checked={Boolean(values["save-cha"])} onChange={onFieldChange} />
                         <input type="number" className="saves-bonus" id="save-cha-bonus" value={derived["save-cha-bonus"] ?? ""} onChange={onBonusChange} onBlur={onBonusBlur} />
                         <label htmlFor="save-cha">Charisma</label>
                       </div>
                       <p className="description">Saving Throws</p>
                     </div>
                     <div className="skills">
                       <div>
                         <input type="checkbox"  id="acrobatics" className="skill" checked={Boolean(values["acrobatics"])} onChange={onFieldChange} />
                         <input type="number" className="skill-bonus" id="acrobatics-bonus" value={derived["acrobatics-bonus"] ?? ""} onChange={onBonusChange} onBlur={onBonusBlur} />
                         <label htmlFor="acrobatics"> Acrobatics</label><span className="grey"> (Dex)</span>
                       </div>
                       <div>
                         <input type="checkbox"  id="handling" className="skill" checked={Boolean(values["handling"])} onChange={onFieldChange} />
                         <input type="number" className="skill-bonus" id="handling-bonus" value={derived["handling-bonus"] ?? ""} onChange={onBonusChange} onBlur={onBonusBlur} />
                         <label htmlFor="handling"> Animal Handling</label><span className="grey"> (Wis)</span>
                       </div>
                       <div>
                         <input type="checkbox"  id="arcana" className="skill" checked={Boolean(values["arcana"])} onChange={onFieldChange} />
                         <input type="number" id="arcana-bonus" className="skill-bonus" value={derived["arcana-bonus"] ?? ""} onChange={onBonusChange} onBlur={onBonusBlur} />
                         <label htmlFor="arcana"> Arcana</label><span className="grey"> (Int)</span>
                       </div>
                       <div>
                         <input type="checkbox"  id="athletics" className="skill" checked={Boolean(values["athletics"])} onChange={onFieldChange} />
                         <input type="number" id="athletics-bonus" className="skill-bonus" value={derived["athletics-bonus"] ?? ""} onChange={onBonusChange} onBlur={onBonusBlur} />
                         <label htmlFor="athletics"> Athletics</label><span className="grey"> (Str)</span>
                       </div>
                       <div>
                         <input type="checkbox"  id="deception" className="skill" checked={Boolean(values["deception"])} onChange={onFieldChange} />
                         <input type="number" id="deception-bonus" className="skill-bonus" value={derived["deception-bonus"] ?? ""} onChange={onBonusChange} onBlur={onBonusBlur} />
                         <label htmlFor="deception"> Deception</label><span className="grey"> (Cha)</span>
                       </div>
                       <div>
                         <input type="checkbox"  id="history" className="skill" checked={Boolean(values["history"])} onChange={onFieldChange} />
                         <input type="number" id="history-bonus" className="skill-bonus" value={derived["history-bonus"] ?? ""} onChange={onBonusChange} onBlur={onBonusBlur} />
                         <label htmlFor="history"> History</label><span className="grey"> (Int)</span>
                       </div>
                       <div>
                         <input type="checkbox"  id="insight" className="skill" checked={Boolean(values["insight"])} onChange={onFieldChange} />
                         <input type="number" id="insight-bonus" className="skill-bonus" value={derived["insight-bonus"] ?? ""} onChange={onBonusChange} onBlur={onBonusBlur} />
                         <label htmlFor="insight"> Insight</label><span className="grey"> (Wis)</span>
                       </div>
                       <div>
                         <input type="checkbox"  id="intimidation" className="skill" checked={Boolean(values["intimidation"])} onChange={onFieldChange} />
                         <input type="number" id="intimidation-bonus" className="skill-bonus" value={derived["intimidation-bonus"] ?? ""} onChange={onBonusChange} onBlur={onBonusBlur} />
                         <label htmlFor="intimidation"> Intimidation</label><span className="grey"> (Cha)</span>
                       </div>
                       <div>
                         <input type="checkbox"  id="invegistation" className="skill" checked={Boolean(values["invegistation"])} onChange={onFieldChange} />
                         <input type="number" id="invegistation-bonus" className="skill-bonus" value={derived["invegistation-bonus"] ?? ""} onChange={onBonusChange} onBlur={onBonusBlur} />
                         <label htmlFor="invegistation"> Invegistation</label><span className="grey"> (Int)</span>
                       </div>
                       <div>
                         <input type="checkbox"  id="medicine" className="skill" checked={Boolean(values["medicine"])} onChange={onFieldChange} />
                         <input type="number" id="medicine-bonus" className="skill-bonus" value={derived["medicine-bonus"] ?? ""} onChange={onBonusChange} onBlur={onBonusBlur} />
                         <label htmlFor="medicine"> Medicine</label><span className="grey"> (Wis)</span>
                       </div>
                       <div>
                         <input type="checkbox"  id="nature" className="skill" checked={Boolean(values["nature"])} onChange={onFieldChange} />
                         <input type="number" id="nature-bonus" className="skill-bonus" value={derived["nature-bonus"] ?? ""} onChange={onBonusChange} onBlur={onBonusBlur} />
                         <label htmlFor="nature"> Nature</label><span className="grey"> (Int)</span>
                       </div>
                       <div>
                         <input type="checkbox"  id="perception" className="skill" checked={Boolean(values["perception"])} onChange={onFieldChange} />
                         <input type="number" id="perception-bonus" className="skill-bonus" value={derived["perception-bonus"] ?? ""} onChange={onBonusChange} onBlur={onBonusBlur} />
                         <label htmlFor="perception"> Perception</label><span className="grey"> (Wis)</span>
                       </div>
                       <div>
                         <input type="checkbox"  id="performance" className="skill" checked={Boolean(values["performance"])} onChange={onFieldChange} />
                         <input type="number" id="performance-bonus" className="skill-bonus" value={derived["performance-bonus"] ?? ""} onChange={onBonusChange} onBlur={onBonusBlur} />
                         <label htmlFor="performance"> Performance</label><span className="grey"> (Cha)</span>
                       </div>
                       <div>
                         <input type="checkbox"  id="presuasion" className="skill" checked={Boolean(values["presuasion"])} onChange={onFieldChange} />
                         <input type="number" id="presuasion-bonus" className="skill-bonus" value={derived["presuasion-bonus"] ?? ""} onChange={onBonusChange} onBlur={onBonusBlur} />
                         <label htmlFor="presuasion"> Presuasion</label><span className="grey"> (Cha)</span>
                       </div>
                       <div>
                         <input type="checkbox"  id="religion" className="skill" checked={Boolean(values["religion"])} onChange={onFieldChange} />
                         <input type="number" id="religion-bonus" className="skill-bonus" value={derived["religion-bonus"] ?? ""} onChange={onBonusChange} onBlur={onBonusBlur} />
                         <label htmlFor="religion"> Religion</label><span className="grey"> (Int)</span>
                       </div>
                       <div>
                         <input type="checkbox"  id="sleight" className="skill" checked={Boolean(values["sleight"])} onChange={onFieldChange} />
                         <input type="number" id="sleight-bonus" className="skill-bonus" value={derived["sleight-bonus"] ?? ""} onChange={onBonusChange} onBlur={onBonusBlur} />
                         <label htmlFor="sleight"> Sleight of hand</label><span className="grey"> (Dex)</span>
                       </div>
                       <div>
                         <input type="checkbox"  id="stealth" className="skill" checked={Boolean(values["stealth"])} onChange={onFieldChange} />
                         <input type="number" id="stealth-bonus" className="skill-bonus" value={derived["stealth-bonus"] ?? ""} onChange={onBonusChange} onBlur={onBonusBlur} />
                         <label htmlFor="stealth"> Stealth</label><span className="grey"> (Dex)</span>
                       </div>
                       <div>
                         <input type="checkbox"  id="survival" className="skill" checked={Boolean(values["survival"])} onChange={onFieldChange} />
                         <input type="number" id="survival-bonus" className="skill-bonus" value={derived["survival-bonus"] ?? ""} onChange={onBonusChange} onBlur={onBonusBlur} />
                         <label htmlFor="survival"> Survival</label><span className="grey"> (Wis)</span>
                       </div>
                       <p className="description">Skills</p>
                     </div>
                   </div>
                 </div>
                 <div className="wis-passive flex-row-nowrap">
                   <input type="text" id="passive-wis" value={derived.passiveWis} readOnly /><label htmlFor="passive-wis">PASSIVE WISDOM (PERCEPTION)</label>
                 </div>
                 <div className="other-proficiencies flex-col border-square">
                   <textarea id="other-proficiencies" className="text-input" defaultValue={values["other-proficiencies"] ?? ""} onChange={onFieldChange}></textarea>
                   <p>OTHER PROFICIENCIES & LANGUAGES</p>
                 </div>
               </div>
  );
}
