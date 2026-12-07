const KEY = "orbital-deep-space-save-v1";
const defaults = {phase:"hangar", visited:[], samples:0, fuel:100, hull:100, oxygen:100, health:100, credits:0, systems:{}, tutorialDone:false, destination:"Earth Orbit"};
export function loadGame(){try{const raw=localStorage.getItem(KEY);if(!raw)return structuredClone(defaults);return {...structuredClone(defaults),...JSON.parse(raw)};}catch(e){console.warn("Save data invalid; restoring defaults.",e);localStorage.removeItem(KEY);return structuredClone(defaults);}}
export function saveGame(state){try{localStorage.setItem(KEY,JSON.stringify(state));return true;}catch(e){console.error("Save failed",e);return false;}}
export function hasSave(){return !!localStorage.getItem(KEY);}
export function clearSave(){localStorage.removeItem(KEY);}
