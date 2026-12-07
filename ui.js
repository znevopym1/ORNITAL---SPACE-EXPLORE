export const $=(id)=>document.getElementById(id);
export function show(el){el.classList.remove("hidden");}
export function hide(el){el.classList.add("hidden");}
let toastTimer;
export function toast(message){const el=$("toast");el.textContent=message;show(el);clearTimeout(toastTimer);toastTimer=setTimeout(()=>hide(el),2600);}
export function setPhase(name){$("phase-label").textContent=name.toUpperCase();}
export function updateHud(state,flight,mode){$("mode-value").textContent=mode.toUpperCase();$("speed-value").textContent=(flight?.speed||0).toFixed(1)+" m/s";$("alt-value").textContent=Math.round(flight?.altitude||0).toLocaleString()+" m";$("fuel-value").textContent=Math.round(state.fuel)+"%";$("hull-value").textContent=Math.round(state.hull)+"%";$("oxygen-value").textContent=Math.round(state.oxygen)+"%";$("power-state").textContent=state.systems.power?"ONLINE":"OFF";$("engine-state").textContent=state.systems.engine?"READY":"STANDBY";$("nav-state").textContent=state.systems.navigation?"LOCKED":"OFF";$("life-state").textContent=state.systems.oxygen?"ONLINE":"OFF";for(const [id,key] of [["power-light","power"],["engine-light","engine"],["nav-light","navigation"],["life-light","oxygen"]])$(id).classList.toggle("on",!!state.systems[key]);}
