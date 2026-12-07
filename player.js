import * as THREE from "three";
export class Player{
 constructor(camera){this.camera=camera;this.position=new THREE.Vector3(0,1.7,18);this.yaw=0;this.pitch=0;this.speed=7;this.enabled=true;this.velocity=new THREE.Vector3();}
 update(dt,keys,sceneMode){if(!this.enabled)return;const forward=new THREE.Vector3(-Math.sin(this.yaw),0,-Math.cos(this.yaw));const right=new THREE.Vector3(Math.cos(this.yaw),0,-Math.sin(this.yaw));const move=new THREE.Vector3();if(keys.KeyW)move.add(forward);if(keys.KeyS)move.sub(forward);if(keys.KeyD)move.add(right);if(keys.KeyA)move.sub(right);if(move.lengthSq())move.normalize();this.position.addScaledVector(move,dt*this.speed*(keys.ShiftLeft?1.6:1));if(sceneMode==="surface")this.position.y=1.7;this.camera.position.copy(this.position);this.camera.rotation.order="YXZ";this.camera.rotation.y=this.yaw;this.camera.rotation.x=this.pitch;}
 look(dx,dy,sensitivity=.002){this.yaw-=dx*sensitivity;this.pitch-=dy*sensitivity;this.pitch=Math.max(-1.35,Math.min(1.35,this.pitch));}
}
