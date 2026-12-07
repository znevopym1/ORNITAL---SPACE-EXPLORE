import * as THREE from "three";
export class FlightController{
 constructor(ship){this.ship=ship;this.velocity=new THREE.Vector3();this.speed=0;this.altitude=0;this.active=false;this.launching=false;this.destination="Earth Orbit";}
 update(dt,keys){if(!this.active)return;const thrust=(keys.KeyW?1:0)-(keys.KeyS?1:0);this.speed=Math.max(0,Math.min(95,this.speed+thrust*dt*10));this.ship.translateZ(-this.speed*dt*.12);this.ship.rotation.y+=(keys.KeyA?1:0)*dt*.45-(keys.KeyD?1:0)*dt*.45;this.ship.rotation.x+=(keys.ArrowUp?1:0)*dt*.35-(keys.ArrowDown?1:0)*dt*.35;this.ship.rotation.z+=(keys.KeyQ?1:0)*dt*.35-(keys.KeyE?1:0)*dt*.35;this.altitude=Math.min(120000,this.altitude+Math.max(0,this.speed)*dt*15);const engine=this.ship.userData.engine;if(engine)engine.material.opacity=thrust?0.75:0.12;}
}
