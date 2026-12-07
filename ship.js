import * as THREE from "three";
export function createShip(scene){
 const ship=new THREE.Group();ship.name="ORBITAL_EXPLORER";
 const hull=new THREE.Mesh(new THREE.CylinderGeometry(1.45,1.8,15,16,1),new THREE.MeshStandardMaterial({color:0x9aa6a8,metalness:.72,roughness:.38}));hull.rotation.x=Math.PI/2;ship.add(hull);
 const nose=new THREE.Mesh(new THREE.ConeGeometry(1.45,4,16),new THREE.MeshStandardMaterial({color:0xc4ceca,metalness:.6,roughness:.3}));nose.rotation.x=-Math.PI/2;nose.position.z=-9;ship.add(nose);
 const cockpit=new THREE.Mesh(new THREE.SphereGeometry(1.25,16,10,0,Math.PI*2,0,Math.PI/2),new THREE.MeshStandardMaterial({color:0x244653,metalness:.7,roughness:.12,transparent:true,opacity:.9}));cockpit.position.set(0,1.05,-5.3);ship.add(cockpit);
 const wingMat=new THREE.MeshStandardMaterial({color:0x334d58,metalness:.55,roughness:.5});
 for(const s of [-1,1]){const wing=new THREE.Mesh(new THREE.BoxGeometry(5,.18,3.4),wingMat);wing.position.set(s*3.4,0,2.5);ship.add(wing);const panel=new THREE.Mesh(new THREE.BoxGeometry(3.2,.08,2.5),new THREE.MeshStandardMaterial({color:0x244c70,metalness:.3,roughness:.4}));panel.position.set(s*6.3,.12,2.5);ship.add(panel);const thruster=new THREE.Mesh(new THREE.CylinderGeometry(.55,.7,1.2,12),new THREE.MeshStandardMaterial({color:0x20282d,metalness:.8}));thruster.rotation.x=Math.PI/2;thruster.position.set(s*.8,0,8);ship.add(thruster);}
 const engine=new THREE.Mesh(new THREE.ConeGeometry(.85,4,16),new THREE.MeshBasicMaterial({color:0x42bfe4,transparent:true,opacity:.0}));engine.rotation.x=Math.PI/2;engine.position.z=10.3;ship.add(engine);ship.userData.engine=engine;
 ship.position.set(0,0,0);scene.add(ship);return ship;
}
