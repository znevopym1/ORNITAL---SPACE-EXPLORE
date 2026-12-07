import * as THREE from "three";
import {HostileAI} from "./ai.js";
export function spawnHostile(scene,position){const group=new THREE.Group();const mat=new THREE.MeshStandardMaterial({color:0x263e38,roughness:.7});const body=new THREE.Mesh(new THREE.CapsuleGeometry(.48,1.1,4,8),mat);body.position.y=1;group.add(body);const head=new THREE.Mesh(new THREE.SphereGeometry(.38,12,10),new THREE.MeshStandardMaterial({color:0x7eaa83,emissive:0x163b27}));head.position.y=1.95;group.add(head);group.position.copy(position);scene.add(group);return new HostileAI(group);}
export function shootRay(camera,enemy){const ray=new THREE.Raycaster();ray.setFromCamera(new THREE.Vector2(0,0),camera);const hits=ray.intersectObject(enemy.mesh,true);return hits.length>0;}
