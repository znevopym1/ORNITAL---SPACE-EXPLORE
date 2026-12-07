let ctx=null, master=null;
export function initAudio(){if(ctx)return;try{ctx=new (window.AudioContext||window.webkitAudioContext)();master=ctx.createGain();master.gain.value=.12;master.connect(ctx.destination);}catch(e){console.warn("Audio unavailable",e);}}
export function tone(freq=440,duration=.12,type="sine",volume=.15){if(!ctx)return;const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=freq;g.gain.setValueAtTime(volume,ctx.currentTime);g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+duration);o.connect(g);g.connect(master);o.start();o.stop(ctx.currentTime+duration);}
export function engineHum(on){if(!ctx)return;if(on)tone(72,.8,"sawtooth",.05);}
