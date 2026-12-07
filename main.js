import * as THREE from "three";
import {createShip} from "./ship.js";
import {Player} from "./player.js";
import {FlightController} from "./flight.js";
import {makePlanetScene,PLANETS} from "./planets.js";
import {spawnHostile,shootRay} from "./combat.js";
import {Exploration} from "./exploration.js";
import {loadGame,saveGame,hasSave} from "./storage.js";
import {initAudio,tone,engineHum} from "./audio.js";
import { $,show,hide,toast,setPhase,updateHud } from "./ui.js";
import {travelEstimate} from "./navigation.js";

const canvas=$("view"), renderer=new THREE.WebGLRenderer({canvas,antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
const scene=new THREE.Scene();scene.background=new THREE.Color(0x111a22);
const camera=new THREE.PerspectiveCamera(70,innerWidth/innerHeight,.1,1500);
const hemi=new THREE.HemisphereLight(0xb9d8e3,0x29313a,2.1);scene.add(hemi);const sun=new THREE.DirectionalLight(0xffe6c2,3.2);sun.position.set(-25,50,20);sun.castShadow=true;scene.add(sun);
const clock=new THREE.Clock(), keys={};let state=loadGame(), mode="menu", sceneMode="hangar", player=new Player(camera), ship=createShip(scene), flight=new FlightController(ship), exploration=new Exploration(), hostile=null, enemyHealth=100, cameraThird=false, pointerLocked=false, nearTarget=null, paused=false, samples=0, countdown=0, firingCooldown=0;
const objects=[];
function mat(color,roughness=.8,metalness=.1){return new THREE.MeshStandardMaterial({color,roughness,metalness});}
function box(w,h,d,m,x,y,z,cast=true){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=cast;o.receiveShadow=true;scene.add(o);objects.push(o);return o;}
function clearWorld(){for(const o of objects){scene.remove(o);o.geometry?.dispose();}objects.length=0;}
function buildHangar(){
 scene.background=new THREE.Color(0x101a23);scene.fog=new THREE.Fog(0x101a23,55,180);
 const floor=box(180,1,180,mat(0x303b42),0,-.6,0,false);
 for(let x=-70;x<=70;x+=20){box(1,24,1,mat(0x4a5559,.65,.65),x,11,0);box(180,.7,1,mat(0x28343b,.6,.5),0,23,x);}
 for(let z=-70;z<=70;z+=20){box(1,24,1,mat(0x465157,.65,.6),0,11,z);}
 for(let x=-60;x<=60;x+=20){const l=new THREE.PointLight(0x9ed9dc,40,38);l.position.set(x,17,0);scene.add(l);}
 // gantry and maintenance structures
 for(let s of [-1,1]){box(7,10,38,mat(0x3b484e,.7,.5),s*14,4,-3);for(let z=-18;z<18;z+=5)box(8,.3,.3,mat(0x9b9b87),s*14,8,z);}
 ship.position.set(0,5,-2);ship.rotation.set(0,Math.PI,0);
 const stripe=mat(0xd4a65d);for(let z=-55;z<55;z+=8)box(1,.025,3,stripe,-5,-.08,z,false);
 // crates, tool carts and robotic maintenance arm
 for(let i=0;i<12;i++){const x=(i%4-1.5)*5+24,z=Math.floor(i/4)*8-12;box(2,2,2,mat(0x58656a),x,1,z);}
 const robot=box(.8,2,.8,mat(0x9da9a5,.4,.6),-19,1,-12);robot.rotation.z=-.2;
 player.position.set(0,1.7,25);player.yaw=0;player.pitch=0;player.update(0,{},sceneMode);
 $("objective").textContent="우주선으로 이동해 E 키를 눌러 탑승하세요.";
}
function buildCockpit(){
 clearWorld();scene.background=new THREE.Color(0x02070b);scene.fog=null;
 const floor=box(30,1,30,mat(0x18232b),0,-1,0,false);
 // cockpit interior around seated camera
 for(let x of [-2.6,2.6])box(.18,3,7,mat(0x38454c),x,.5,-2);
 box(5.4,.35,1.3,mat(0x253942),0,-.1,-4);
 for(let i=0;i<9;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.42,.22,.06),mat(i%3===0?0x6aa9a4:0x364c55));m.position.set(-1.8+(i%5)*.9,.18+Math.floor(i/5)*.35,-3.3);scene.add(m);objects.push(m);}
 const windowMesh=new THREE.Mesh(new THREE.PlaneGeometry(5,2.7),new THREE.MeshBasicMaterial({color:0x142b3b}));windowMesh.position.set(0,1.8,-7);scene.add(windowMesh);objects.push(windowMesh);
 camera.position.set(0,1.55,0);camera.rotation.set(0,0,0);player.enabled=false;
}
function enterGame(){initAudio();mode="onfoot";sceneMode="hangar";buildHangar();showHud();hide($("title-screen"));toast("격납고에 진입했습니다. 우주선에 접근하세요.");}
function showHud(){["topbar","left-hud","right-hud","controls"].forEach(id=>show($(id)));updateHud(state,flight,mode);}
function interact(){
 if(mode==="onfoot"&&sceneMode==="hangar"){if(player.position.distanceTo(new THREE.Vector3(0,5,-2))<17){mode="cockpit";buildCockpit();show($("cockpit-panel"));setPhase("COCKPIT");$("objective").textContent="체크리스트의 9개 시스템을 모두 확인하세요.";toast("조종석에 탑승했습니다.");}else toast("우주선 탑승 통로에 더 가까이 이동하세요.");}
 else if(mode==="cockpit"){hide($("cockpit-panel"));buildHangar();mode="onfoot";setPhase("HANGAR");}
 else if(mode==="flight"){show($("nav-panel"));}
 else if(mode==="surface"){show($("surface-panel"));}
}
function launch(){
 if(countdown>0)return;hide($("cockpit-panel"));countdown=10;$("launch-count").classList.remove("hidden");$("launch-count").querySelector("b").textContent=countdown;state.phase="launch";saveGame(state);tone(180,.25,"square");
}
function beginFlight(){clearWorld();scene.background=new THREE.Color(0x020611);scene.fog=null;for(let i=0;i<600;i++){const star=new THREE.Mesh(new THREE.SphereGeometry(.12,5,5),new THREE.MeshBasicMaterial({color:0xdce9f5}));star.position.set((Math.random()-.5)*900,(Math.random()-.5)*500,(Math.random()-.5)*900);scene.add(star);objects.push(star);}ship.position.set(0,0,0);ship.rotation.set(0,0,0);scene.add(ship);camera.position.set(0,2,15);camera.lookAt(ship.position);player.enabled=false;flight.active=true;mode="flight";sceneMode="space";setPhase("SPACE FLIGHT");$("objective").textContent="우주 비행 중입니다. E 키를 눌러 항법 시스템을 여세요.";state.phase="flight";state.systems.power=true;state.systems.engine=true;state.systems.navigation=true;state.systems.oxygen=true;saveGame(state);toast("대기권 돌파 완료. 우주 비행을 시작합니다.");}
function landOn(name){hide($("nav-panel"));clearWorld();flight.active=false;mode="surface";sceneMode="surface";const data=makePlanetScene(scene,name);const amb=new THREE.HemisphereLight(0xd4e4ef,0x42382e,1.5);scene.add(amb);objects.push(amb);player.position.set(0,1.7,15);player.yaw=0;player.pitch=0;player.enabled=true;camera.position.copy(player.position);state.destination=name;state.phase="surface";if(!state.visited.includes(name))state.visited.push(name);exploration.reset();hostile=null;if(name==="Kepler-186f"){hostile=spawnHostile(scene,new THREE.Vector3(0,0,-12));show($("combat-panel"));enemyHealth=100;updateCombat();$("combat-message").textContent="적대 생명체가 탐사원을 발견했습니다. 마우스 왼쪽 버튼으로 발사하세요.";}else hide($("combat-panel"));$("surface-description").textContent=data.desc;setPhase(name.toUpperCase()+" SURFACE");$("objective").textContent="주변 지형을 조사하고 샘플 3개를 수집하세요.";toast(name+" 착륙 완료. 표면 탐사를 시작합니다.");saveGame(state);}
function updateCombat(){ $("enemy-health-label").textContent=Math.round(enemyHealth)+"%";$("enemy-health-bar").style.width=enemyHealth+"%";$("player-health-label").textContent=Math.round(state.health)+"%";$("player-health-bar").style.width=state.health+"%";}
function showPause(){if(mode==="menu")return;paused=true;show($("pause-screen"));document.exitPointerLock?.();}
function resume(){paused=false;hide($("pause-screen"));}
function scan(){if(exploration.scan()){state.samples=exploration.samples;$("sample-count").textContent=state.samples+" / 3";state.credits+=25;toast("지질 샘플 확보 +25 CR");tone(680,.12);if(state.samples>=3){$("objective").textContent="샘플 수집 완료. 우주선으로 복귀하세요.";}}else toast("이 지역의 샘플을 모두 수집했습니다.");saveGame(state);}
function shoot(){if(mode!=="surface"||!hostile?.alive||firingCooldown>0)return;firingCooldown=.35;tone(190,.08,"sawtooth",.1);if(shootRay(camera,hostile)){enemyHealth=Math.max(0,enemyHealth-25);hostile.damage(25);updateCombat();if(enemyHealth<=0){$("combat-message").textContent="위협 제거 완료. 외계 광물 샘플을 확보했습니다.";state.credits+=200;state.samples++;toast("적대 생명체 제거 +200 CR");saveGame(state);}}else toast("빗나갔습니다.");}
function tick(dt){
 if(paused)return;
 if(countdown>0){countdown-=dt;if(countdown>0){$("launch-count").querySelector("b").textContent=Math.ceil(countdown);}else{$("launch-count").classList.add("hidden");beginFlight();}}
 if(mode==="onfoot")player.update(dt,keys,sceneMode);
 if(mode==="flight"){flight.update(dt,keys);camera.position.lerp(new THREE.Vector3(ship.position.x,ship.position.y+2,ship.position.z+18),.08);camera.lookAt(ship.position);if(keys.KeyC){cameraThird=!cameraThird;keys.KeyC=false;}if(cameraThird){camera.position.set(ship.position.x+12,ship.position.y+7,ship.position.z+17);camera.lookAt(ship.position);}}
 if(mode==="surface"){player.update(dt,keys,sceneMode);if(hostile?.alive)hostile.update(dt,player,(damage)=>{state.health=Math.max(0,state.health-damage);updateCombat();if(state.health<=0){toast("탐사원 생명 유지 시스템 고장. 임무 실패.");state.health=100;landOn("Kepler-186f");}});}
 firingCooldown=Math.max(0,firingCooldown-dt);
 if(mode==="flight"||mode==="onfoot"||mode==="surface")updateHud(state,flight,mode);
}
function loop(){requestAnimationFrame(loop);const dt=Math.min(clock.getDelta(),.05);tick(dt);renderer.render(scene,camera);}
function onKey(e,down){keys[e.code]=down;if(["Space","ArrowUp","ArrowDown"].includes(e.code))e.preventDefault();if(!down)return;if(e.code==="KeyE")interact();if(e.code==="Escape"){if(paused)resume();else showPause();}if(e.code==="KeyC"&&mode!=="flight"){cameraThird=!cameraThird;toast(cameraThird?"3인칭 카메라":"1인칭 카메라");}if(e.code==="KeyM"&&mode==="flight")show($("nav-panel"));}
window.addEventListener("keydown",e=>onKey(e,true));window.addEventListener("keyup",e=>onKey(e,false));
canvas.addEventListener("click",()=>{if(mode==="onfoot"||mode==="surface"){canvas.requestPointerLock?.();}});
document.addEventListener("pointerlockchange",()=>{pointerLocked=document.pointerLockElement===canvas;});
document.addEventListener("mousemove",e=>{if(pointerLocked&&player.enabled)player.look(e.movementX,e.movementY);});
canvas.addEventListener("mousedown",e=>{if(e.button===0)shoot();});
$("start-btn").onclick=enterGame;$("continue-btn").onclick=()=>{if(hasSave()){state=loadGame();enterGame();toast("저장된 탐사 기록을 불러왔습니다.");}else toast("저장된 게임이 없습니다.");};$("training-btn").onclick=()=>{enterGame();show($("briefing"));$("brief-title").textContent="FLIGHT TRAINING";$("brief-text").textContent="WASD로 이동하고 우주선에 접근해 E 키를 누르세요. 조종석 체크리스트를 완료하면 발사할 수 있습니다.";};
$("brief-close").onclick=()=>hide($("briefing"));$("cockpit-exit").onclick=interact;$("launch-btn").onclick=launch;
document.querySelectorAll("[data-check]").forEach(btn=>btn.onclick=()=>{const key=btn.dataset.check;state.systems[key]=true;btn.classList.add("done");btn.querySelector("b").textContent="VERIFIED";tone(520,.08);const count=document.querySelectorAll(".check-grid button.done").length;$("check-progress").textContent=count+" / 9 SYSTEMS VERIFIED";$("launch-btn").disabled=count!==9;if(count===9){$("objective").textContent="모든 시스템 확인 완료. 발사 승인을 요청하세요.";toast("비행 전 점검 완료.");}updateHud(state,flight,mode);});
$("nav-close").onclick=()=>hide($("nav-panel"));document.querySelectorAll("[data-planet]").forEach(btn=>btn.onclick=()=>{const name=btn.dataset.planet;$("destination").textContent=name.toUpperCase();$("distance").textContent=travelEstimate(name);toast(name+" 항법 경로 설정 완료. 접근 중...");setTimeout(()=>landOn(name),1800);});
$("scan-btn").onclick=scan;$("return-ship-btn").onclick=()=>{hide($("surface-panel"));hide($("combat-panel"));mode="flight";sceneMode="space";player.enabled=false;flight.active=true;scene.background=new THREE.Color(0x020611);toast("이륙 절차가 시작됩니다. 우주선으로 복귀했습니다.");setPhase("SPACE FLIGHT");};
$("combat-close").onclick=()=>hide($("combat-panel"));$("resume-btn").onclick=resume;$("save-btn").onclick=()=>{saveGame(state);toast("게임이 저장되었습니다.");};$("main-menu-btn").onclick=()=>{resume();hide($("topbar"));hide($("left-hud"));hide($("right-hud"));hide($("controls"));show($("title-screen"));mode="menu";};
window.addEventListener("resize",()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
buildHangar();loop();
