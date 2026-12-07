export class Exploration{
 constructor(){this.samples=0;this.maxSamples=3;this.active=false;}
 scan(){if(this.samples>=this.maxSamples)return false;this.samples++;return true;}
 reset(){this.samples=0;}
}
