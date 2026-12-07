export class HostileAI{
  constructor(mesh){this.mesh=mesh;this.health=100;this.cooldown=0;this.alive=true;this.phase=0;}
  update(dt,player,onHit){if(!this.alive)return;const d=this.mesh.position.distanceTo(player.position);this.phase+=dt;this.mesh.lookAt(player.position.x,this.mesh.position.y,player.position.z);if(d>3.2){const dir=player.position.clone().sub(this.mesh.position).normalize();this.mesh.position.addScaledVector(dir,dt*1.1);}else{this.cooldown-=dt;if(this.cooldown<=0){this.cooldown=1.5;onHit(7);}}this.mesh.position.y=.9+Math.sin(this.phase*3)*.08;}
  damage(n){this.health=Math.max(0,this.health-n);if(this.health===0)this.alive=false;return this.health;}
}
