import * as THREE from "three";
export const PLANETS={
 Moon:{color:0x858b91,size:13,desc:"회색 크레이터 지형. 낮은 중력의 달 표면입니다.",sky:0x080c14},
 Mars:{color:0xa84f36,size:14,desc:"붉은 사막과 고대 강의 흔적이 남은 화성입니다.",sky:0x4a211b},
 Europa:{color:0xb7d6dc,size:12,desc:"얼음 균열 아래에 바다가 숨겨져 있을 가능성이 있습니다.",sky:0x162b38},
 Titan:{color:0xc18a42,size:14,desc:"주황색 안개와 메탄 호수가 있는 타이탄입니다.",sky:0x56351e},
 "Kepler-186f":{color:0x527d65,size:15,desc:"생물 발광 식생과 정체불명의 구조물이 발견된 미지의 행성입니다.",sky:0x102b2b}
};
export function makePlanetScene(scene,name){
 const data=PLANETS[name]||PLANETS.Moon;scene.background=new THREE.Color(data.sky);
 const ground=new THREE.Mesh(new THREE.PlaneGeometry(500,500,80,80),new THREE.MeshStandardMaterial({color:data.color,roughness:1}));ground.rotation.x=-Math.PI/2;ground.position.y=-.12;scene.add(ground);
 const rng=(n)=>{let x=Math.sin(n*127.1+name.length*31.7)*43758.5453;return x-Math.floor(x);};
 for(let i=0;i<150;i++){const x=(rng(i)-.5)*170,z=(rng(i+300)-.5)*170,r=.3+rng(i+600)*1.6;const rock=new THREE.Mesh(new THREE.DodecahedronGeometry(r,0),new THREE.MeshStandardMaterial({color:data.color===0x527d65?0x284d3e:0x66686a,roughness:1}));rock.position.set(x,r*.5,z);rock.rotation.set(rng(i+900),rng(i+1000),rng(i+1100));scene.add(rock);}
 if(name==="Kepler-186f"){for(let i=0;i<28;i++){const p=new THREE.Mesh(new THREE.ConeGeometry(.35+rng(i+20)*.5,2+rng(i+40)*3,7),new THREE.MeshStandardMaterial({color:0x4ac7a0,emissive:0x0b4c42,emissiveIntensity:1.3}));p.position.set((rng(i+70)-.5)*90,1,(rng(i+90)-.5)*90);scene.add(p);}}
 return data;
}
