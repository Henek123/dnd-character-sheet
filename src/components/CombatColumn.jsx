export default function CombatColumn({ values, onFieldChange }) {
  return (
    <div className="second-column flex-row-wrap">
                 <div className="flex-col-rev-nowrap border-triangle armor-class">
                   <label htmlFor="armor-class">Armor <br />Class</label>
                   <input type="text" id="armor-class" className="text-input" defaultValue={values["armor-class"] ?? ""} onChange={onFieldChange} />
                 </div>
                 <div className="flex-col-rev-nowrap one-third border-square initiative">
                   <label htmlFor="initiative">Initiative</label>
                   <input type="text" id="initiative" className="text-input" defaultValue={values["initiative"] ?? ""} onChange={onFieldChange} />
                 </div>
                 <div className="flex-col-rev-nowrap one-third border-square speed">
                   <label htmlFor="speed">Speed</label>
                   <input type="text" id="speed" className="text-input" defaultValue={values["speed"] ?? ""} onChange={onFieldChange} />
                 </div>
                 <div className="hp-max">
                   <div className="hp-maximum">
                     <label className="grey" htmlFor="max-hp">Hit Point Max</label>
                     <input type="number" id="max-hp" className="text-input" defaultValue={values["max-hp"] ?? ""} onChange={onFieldChange} />
                   </div>
                   <div className="flex-col-rev-nowrap hp-current">
                     <label htmlFor="current-hp">Current Hit Points</label>
                     <input type="number" id="current-hp" className="text-input" defaultValue={values["current-hp"] ?? ""} onChange={onFieldChange} />
                   </div>
                 </div>
                 <div className="flex-col-rev-nowrap" id="hp-temp" >
                   <label htmlFor="temp-hp">Temporary Hit Points</label><input type="text" id="temp-hp" className="text-input" defaultValue={values["temp-hp"] ?? ""} onChange={onFieldChange} />
                 </div>
                 <div className="border-square hit-dice">
                   <div className="hp-dice-total flex-row-nowrap">
                     <label htmlFor="total-dice" className="grey">Total</label>
                     <input type="number" id="total-dice" className="text-input" defaultValue={values["total-dice"] ?? ""} onChange={onFieldChange} />
                   </div>
                   <div className="flex-col-rev-nowrap hp-dice">
                     <label htmlFor="dice-hp">Hit Dice</label>
                     <input type="text" id="dice-hp" className="text-input" defaultValue={values["dice-hp"] ?? ""} onChange={onFieldChange} />
                   </div>
                 </div>
                 <div className="death-saves border-square">
                   <div className="successes-container flex-row-wrap">
                     <p>SUCCESSES</p>
                     <input type="checkbox" className="death-throw" id="success-1" checked={Boolean(values["success-1"])} onChange={onFieldChange} />
                     <input type="checkbox" className="death-throw" id="success-2" checked={Boolean(values["success-2"])} onChange={onFieldChange} />
                     <input type="checkbox" className="death-throw" id="success-3" checked={Boolean(values["success-3"])} onChange={onFieldChange} />
                   </div>
                   <div className="failures-container flex-row-wrap">
                     <p>FAILURES</p>
                     <input type="checkbox" className="death-throw" id="failure-1" checked={Boolean(values["failure-1"])} onChange={onFieldChange} />
                     <input type="checkbox" className="death-throw" id="failure-2" checked={Boolean(values["failure-2"])} onChange={onFieldChange} />
                     <input type="checkbox" className="death-throw" id="failure-3" checked={Boolean(values["failure-3"])} onChange={onFieldChange} />
                   </div>
                   <p>DEATH SAVES</p>
                 </div>
                 <div className="weapons-spells flex-col border-square">
                   <div className="weapon-desc flex-row-nowrap">
                     <div className="grey">NAME</div>
                     <div className="grey">ATTACK BONUS</div>
                     <div className="grey">DAMAGE</div>
                   </div>
                   <div id="weapon-1" className="weapon flex-row-nowrap">
                     <input type="text" className="text-input" id="wpn-name-1" defaultValue={values["wpn-name-1"] ?? ""} onChange={onFieldChange} />
                     <input type="text" className="text-input" id="wpn-attack-1" defaultValue={values["wpn-attack-1"] ?? ""} onChange={onFieldChange} />
                     <input type="text" className="text-input" id="wpn-dmg-1" defaultValue={values["wpn-dmg-1"] ?? ""} onChange={onFieldChange} />
                   </div>
                   <div id="weapon-2" className="weapon flex-row-nowrap">
                     <input type="text" className="text-input" id="wpn-name-2" defaultValue={values["wpn-name-2"] ?? ""} onChange={onFieldChange} />
                     <input type="text" className="text-input" id="wpn-attack-2" defaultValue={values["wpn-attack-2"] ?? ""} onChange={onFieldChange} />
                     <input type="text" className="text-input" id="wpn-dmg-2" defaultValue={values["wpn-dmg-2"] ?? ""} onChange={onFieldChange} />
                   </div>
                   <div id="weapon-3" className="weapon flex-row-nowrap">
                     <input type="text" className="text-input" id="wpn-name-3" defaultValue={values["wpn-name-3"] ?? ""} onChange={onFieldChange} />
                     <input type="text" className="text-input" id="wpn-attack-3" defaultValue={values["wpn-attack-3"] ?? ""} onChange={onFieldChange} />
                     <input type="text" className="text-input" id="wpn-dmg-3" defaultValue={values["wpn-dmg-3"] ?? ""} onChange={onFieldChange} />
                   </div>
                   <textarea id="other-weapons" className="text-input" defaultValue={values["other-weapons"] ?? ""} onChange={onFieldChange}></textarea>
                   <p>ATTACKS & SPELLCASTING</p>
                 </div>
                 <div className="equipment-money flex-row-wrap border-square">
                   <div className="money flex-col">
                     <div>
                       <label htmlFor="cp">CP</label>
                       <input type="number" id="cp" className="text-input" defaultValue={values["cp"] ?? ""} onChange={onFieldChange} />
                     </div>
                     <div>
                       <label htmlFor="sp">SP</label>
                       <input type="number" id="sp" className="text-input" defaultValue={values["sp"] ?? ""} onChange={onFieldChange} />
                     </div>
                     <div>
                       <label htmlFor="ep">EP</label>
                       <input type="number" id="ep" className="text-input" defaultValue={values["ep"] ?? ""} onChange={onFieldChange} />
                     </div>
                     <div>
                       <label htmlFor="gp">GP</label>
                       <input type="number" id="gp" className="text-input" defaultValue={values["gp"] ?? ""} onChange={onFieldChange} />
                     </div>
                     <div>
                       <label htmlFor="pp">PP</label>
                       <input type="number" id="pp" className="text-input" defaultValue={values["pp"] ?? ""} onChange={onFieldChange} />
                     </div>
                   </div>
                   <textarea id="equipment" className="text-input" defaultValue={values["equipment"] ?? ""} onChange={onFieldChange}></textarea>
                   <p>EQUIPMENT</p>
                 </div>
               </div>
  );
}
