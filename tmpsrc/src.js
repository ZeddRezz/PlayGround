import * as THREE from 'three';

const style=document.createElement('style');style.textContent=`
@import url('https://fonts.googleapis.com/css2?family=Black+Ops+One&family=Permanent+Marker&display=swap');
*{box-sizing:border-box}html,body,#app{width:100%;height:100%;margin:0;overflow:hidden;background:#09090d;font-family:'Black Ops One',Impact,sans-serif;user-select:none}canvas{display:block}
#hud{position:fixed;inset:0;pointer-events:none;color:#fff;text-transform:uppercase}
.top{position:absolute;top:20px;left:24px;width:310px}.eyebrow{font-size:10px;letter-spacing:4px;color:#e8d99b}.title{font-size:34px;line-height:.9;text-shadow:4px 4px 0 #b02b20}.title i{color:#f2c64d;font-style:normal}
.hpbox{margin-top:14px}.hpname{font-size:12px;margin-bottom:5px}.hp{height:10px;width:220px;background:#260d13;border:2px solid #eee;transform:skew(-12deg);overflow:hidden}.hpfill{height:100%;width:100%;background:linear-gradient(90deg,#ffcf43,#ef4d35);transition:width .2s}
.combo{position:absolute;right:28px;top:22px;text-align:right}.combo .n{font-size:58px;color:#ffcf43;text-shadow:5px 5px 0 #8b1d18}.combo .label{font-size:11px;letter-spacing:4px}
#objective{position:absolute;left:24px;bottom:72px;border-left:4px solid #f2c64d;padding:8px 12px;background:linear-gradient(90deg,#101018cc,transparent);font-size:12px}.objective small{display:block;color:#f2c64d;font-size:9px;letter-spacing:3px;margin-bottom:5px}
#center{position:absolute;left:50%;top:42%;transform:translate(-50%,-50%);text-align:center;opacity:0;transition:opacity .25s}.mission{font-family:'Permanent Marker';font-size:58px;line-height:.8;transform:rotate(-4deg);text-shadow:5px 5px 0 #9b251c}.mission small{display:block;font-family:'Black Ops One';font-size:12px;letter-spacing:8px;color:#f2c64d;margin-top:14px}
#controls{position:absolute;bottom:20px;right:24px;display:flex;gap:10px}.control{pointer-events:auto;width:62px;height:62px;border:2px solid #ffffff55;border-radius:50%;background:#101018aa;color:#fff;font-size:21px;display:grid;place-items:center;box-shadow:inset 0 0 18px #ffffff11}.control.attack{width:76px;height:76px;border-color:#f2c64daa;background:#b02b20cc;font-size:13px}.control.dash{margin-top:16px}
#stick{display:none;position:absolute;left:18px;bottom:18px;width:120px;height:120px;border:1px solid #ffffff33;border-radius:50%;pointer-events:auto;background:#11111855}.knob{position:absolute;width:52px;height:52px;left:34px;top:34px;border-radius:50%;background:#ffffff38;border:2px solid #ffffff88}
#start{position:absolute;inset:0;background:linear-gradient(135deg,#08080de8,#17131acc);display:flex;align-items:center;justify-content:center;pointer-events:auto;text-align:center}.brand{font-size:64px;line-height:.78;text-shadow:6px 6px 0 #9d2520}.brand i{font-style:normal;color:#f2c64d}.brand small{display:block;font-family:'Permanent Marker';font-size:18px;letter-spacing:2px;margin:18px 0 30px}.play{border:2px solid #f2c64d;background:#b02b20;color:#fff;padding:15px 38px;font:16px 'Black Ops One';cursor:pointer;box-shadow:7px 7px 0 #08080d}
#crosshair{position:absolute;left:50%;top:50%;width:5px;height:5px;border:1px solid #fff;border-radius:50%;box-shadow:0 0 8px #fff}
#progress{position:absolute;right:28px;top:112px;width:210px;text-align:right}.level{font-size:12px;color:#f2c64d}.xpbar{height:7px;margin:6px 0 12px;background:#260d13;border:1px solid #ddd;transform:skew(-12deg)}.xpfill{height:100%;width:0;background:#57b8db;transition:width .3s}
#loadoutBtn{position:absolute;right:28px;top:145px;pointer-events:auto;border:1px solid #f2c64d;background:#111118cc;color:#fff;padding:8px 10px;font:10px 'Black Ops One';cursor:pointer}
#loadout{display:none;position:absolute;right:24px;top:186px;width:310px;max-height:calc(100vh - 210px);overflow:auto;pointer-events:auto;background:#0d0d16ed;border:2px solid #f2c64d;padding:14px;box-shadow:8px 8px 0 #b02b20;backdrop-filter:blur(8px)}#loadout h3{margin:0 0 10px;font-size:16px;color:#f2c64d}#loadout h4{margin:12px 0 6px;font-size:10px;letter-spacing:3px;color:#aaa}.gear{width:100%;margin:4px 0;border:1px solid #ffffff35;background:#191823;color:#fff;text-align:left;padding:8px;font:9px 'Black Ops One';cursor:pointer}.gear b{display:block;font-size:11px;color:#fff}.gear span{display:block;color:#57b8db;margin-top:3px}.gear em{display:block;color:#e7a6a0;font-style:normal;margin-top:2px}.gear.active{border-color:#f2c64d;background:#2a1d1d}
#skillText{position:absolute;left:24px;top:132px;font-size:9px;color:#ddd;line-height:1.7}.skillline{color:#57b8db}
@media(max-width:700px){.top{top:12px;left:14px}.title{font-size:24px}.eyebrow{display:none}.combo{right:14px;top:12px}.combo .n{font-size:38px}#objective{bottom:150px;left:14px;font-size:10px}.brand{font-size:44px}.brand small{font-size:13px}#controls{bottom:14px;right:12px}.control{width:54px;height:54px}.control.attack{width:64px;height:64px}#stick{display:block}}
`;
 document.head.appendChild(style);
document.getElementById('app').innerHTML=`<div id="hud"><div class="top"><div class="eyebrow">SHOGUN DISTRICT // 19:45</div><div class="title">NEO <i>BUSHIDO</i></div><div class="hpbox"><div class="hpname">RONIN // HP</div><div class="hp"><div class="hpfill" id="hp"></div></div></div></div><div class="combo"><div class="n" id="combo">0X</div><div class="label">FLOW COMBO</div></div><div id="progress"><div class="level" id="level">LV 1 // 0 XP</div><div class="xpbar"><div class="xpfill" id="xpfill"></div></div></div><button id="loadoutBtn">LOADOUT</button><div id="loadout"></div><div id="skillText"></div><div id="objective"><small>MAIN QUEST</small><span id="objectiveText">DEFEAT THE ENFORCERS</span></div><div id="center"><div class="mission" id="mission">STAY SHARP<small>BLOCK 01 // MOON MARKET</small></div></div><div id="crosshair"></div><div id="stick"><div class="knob" id="knob"></div></div><div id="controls"><div class="control dash" id="dash">DASH</div><div class="control attack" id="attack">SLASH</div></div><div id="start"><div><div class="brand">NEO<br><i>BUSHIDO</i><small>THE LAST SAMURAI HAS THE FIRST BEAT</small></div><button class="play" id="play">ENTER THE BLOCK</button></div></div></div>`;

const scene=new THREE.Scene();scene.background=new THREE.Color(0x09091a);scene.fog=new THREE.Fog(0x09091a,18,48);
const camera=new THREE.PerspectiveCamera(55,innerWidth/innerHeight,.1,100);camera.position.set(0,7,12);
const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;document.getElementById('app').prepend(renderer.domElement);
scene.add(new THREE.HemisphereLight(0x6a78b8,0x24130f,2));const sun=new THREE.DirectionalLight(0xffe1a3,2);sun.position.set(-8,16,8);sun.castShadow=true;scene.add(sun);

function mat(c){return new THREE.MeshStandardMaterial({color:c,roughness:.7})}
function box(x,y,z,c,px=0,py=0,pz=0){const m=new THREE.Mesh(new THREE.BoxGeometry(x,y,z),mat(c));m.position.set(px,py,pz);m.castShadow=m.receiveShadow=true;scene.add(m);return m}
// ground
box(50,.3,50,0x171520,0,-.15,0);
for(let i=-20;i<=20;i+=4){box(.12,.03,40,i%8===0?0xff4b38:0x292938, i,-.005,0)}
// neon torii and market
box(.6,8,.6,0x18131a,-12,4,-10);box(.6,8,.6,0x18131a,12,4,-10);box(25,.8,.8,0xa52d24,0,7,-10);box(21,.45,.45,0x1d1b29,0,5.8,-10);
for(let i=-8;i<=8;i+=4){box(3,4,.8,0x242137,i,2,-13);box(2.5,.18,.9,i%8===0?0xef3a2d:0xeacb75,i,4.2,-12.4)}
// lanterns
for(let i=-14;i<=14;i+=7){const l=new THREE.PointLight(i%14===0?0xff5b3b:0x5a76ff,1.4,9);l.position.set(i,3,i%2?2:-5);scene.add(l);box(.8,.8,.8,i%14===0?0xff4b38:0x5872e8,i,3,i%2?2:-5)}
// sakura
for(const z of [-2,5,10]){const trunk=box(.5,5,.5,0x40291f,-15,2.5,z);const crown=new THREE.Mesh(new THREE.IcosahedronGeometry(3,1),mat(0xff8a98));crown.position.set(-15,6,z);crown.castShadow=true;scene.add(crown)}
// player
const player=new THREE.Group();scene.add(player);
const skin=mat(0x9a633f),clothingMesh=mat(0x16161d),gold=mat(0xe7ba55),red=mat(0x9d2520);
const torso=new THREE.Mesh(new THREE.BoxGeometry(1.2,1.6,.7),clothingMesh);torso.position.y=2.1;torso.castShadow=true;player.add(torso);
const head=new THREE.Mesh(new THREE.SphereGeometry(.55,12,8),skin);head.position.y=3.35;head.castShadow=true;player.add(head);
const hat=new THREE.Mesh(new THREE.CylinderGeometry(1.25,.8,.25,12),gold);hat.position.y=4.05;hat.castShadow=true;player.add(hat);const hatTop=new THREE.Mesh(new THREE.CylinderGeometry(.25,.25,.5,8),mat(0x111119));hatTop.position.y=4.3;player.add(hatTop);
for(const s of [-1,1]){const arm=new THREE.Mesh(new THREE.CapsuleGeometry(.24,.9,4,8),skin);arm.position.set(s*.85,2.15,0);arm.rotation.z=s*.25;player.add(arm)}
const legs=[];for(const s of [-1,1]){const leg=new THREE.Mesh(new THREE.CapsuleGeometry(.28,1.1,4,8),clothingMesh);leg.position.set(s*.38,.65,0);player.add(leg);legs.push(leg)}
const sword=new THREE.Mesh(new THREE.BoxGeometry(.08,.08,2.5),mat(0xdde5ec));sword.position.set(.95,1.9,.7);sword.rotation.x=-.7;player.add(sword);

const enemies=[];
function enemy(x,z){const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);const body=new THREE.Mesh(new THREE.CapsuleGeometry(.55,1.3,4,8),mat(0x2b1834));body.position.y=1.5;body.castShadow=true;g.add(body);const h=new THREE.Mesh(new THREE.BoxGeometry(.8,.75,.8),mat(0x17151c));h.position.y=2.75;g.add(h);const m=new THREE.Mesh(new THREE.BoxGeometry(.2,.15,.82),mat(0xf05a3e));m.position.set(0,2.75,.35);g.add(m);g.health=3;g.dead=false;enemies.push(g)}
enemy(-5,-5);enemy(5,-8);enemy(-8,-12);enemy(8,-3);

let keys={},aim=0,moving=false,hp=100,maxHp=100,combo=0,lastAttack=0,started=false;
let xp=0,level=1,skillPoints=0;
const weapons=[
 {name:'Neon Katana',atk:1,def:0,spd:1,pro:'Balanced cuts',con:'No special advantage'},
 {name:'Boom Naginata',atk:2,def:0,spd:-1,pro:'+2 damage; long reach',con:'-1 turn speed'},
 {name:'Graffiti Wakizashi',atk:0,def:0,spd:2,pro:'+1 combo XP',con:'Lower raw damage'}
];
const clothes=[
 {name:'District Hakama',atk:0,def:0,spd:1,pro:'+1 movement speed',con:'Light protection'},
 {name:'Gold Chain Hanten',atk:1,def:1,spd:-1,pro:'+damage and guard',con:'Less mobility'},
 {name:'Freestyle Haori',atk:1,def:-1,spd:2,pro:'Fast combo flow',con:'Weak defense'}
];
const armor=[
 {name:'Ronin Hood',atk:0,def:1,spd:1,pro:'+10 HP; balanced',con:'Minimal armor'},
 {name:'Street O-Yoroi',atk:-1,def:3,spd:-2,pro:'+35 HP; heavy guard',con:'Slower movement'},
 {name:'Rave Kusazuri',atk:1,def:1,spd:1,pro:'Balanced neon defense',con:'No resistances'}
];
let equipped={weapon:0,clothes:0,armor:0};
function gearStats(){const w=weapons[equipped.weapon],c=clothes[equipped.clothes],a=armor[equipped.armor];return {atk:w.atk+c.atk+a.atk,def:w.def+c.def+a.def,spd:w.spd+c.spd+a.spd}}
function applyEquipmentVisuals(){
  const visualColors=[0x16161d,0x59430f,0x24556f];
  const armorColors=[0x1d1d25,0x6c2830,0x4b2d78];
  clothingMesh.color.setHex(visualColors[equipped.clothes]);
  gold.color.setHex([0xe7ba55,0xf1b82d,0x57d8d1][equipped.armor]);
  red.color.setHex(armorColors[equipped.armor]);
  sword.scale.z=[1,1.35,.82][equipped.weapon];
  sword.material.color.setHex([0xdde5ec,0xffc54a,0x64e6e8][equipped.weapon]);
}
function refreshLoadout(){
 const box=document.getElementById('loadout');
 box.innerHTML='<h3>RONIN LOADOUT</h3>'+[['weapon',weapons],['clothes',clothes],['armor',armor]].map(([type,list])=>`<h4>${type.toUpperCase()}</h4>`+list.map((g,i)=>`<button class="gear ${equipped[type]===i?'active':''}" data-type="${type}" data-index="${i}"><b>${g.name}</b><span>PRO // ${g.pro}</span><em>CON // ${g.con}</em></button>`).join('')).join('');
 box.querySelectorAll('.gear').forEach(b=>b.onclick=()=>{equipped[b.dataset.type]=Number(b.dataset.index);applyGear();refreshLoadout()});
}
function applyGear(){
  const s=gearStats();
  const armorBonus=equipped.armor===1?35:equipped.armor===0||equipped.armor===2?10:0;
  const oldMax=Math.max(1,maxHp);
  const ratio=hp/oldMax;
  maxHp=100+armorBonus+(level-1)*5;
  hp=Math.min(maxHp,Math.max(1,Math.round(maxHp*ratio)));
  document.getElementById('hp').style.width=(hp/maxHp*100)+'%';
  applyEquipmentVisuals();updateSkills();
}
function gainXP(amount){
  xp+=amount+(equipped.weapon===2?1:0);
  while(xp>=level*100){xp-=level*100;level++;skillPoints++;showLevelUp()}
  applyGear();
  document.getElementById('level').textContent=`LV ${level} // ${xp} XP`;
  document.getElementById('xpfill').style.width=Math.min(100,xp/(level*100)*100)+'%';
}
function showLevelUp(){const c=document.getElementById('center');c.innerHTML='<div class="mission">LEVEL UP '+level+'<small>NEW SKILL RANK UNLOCKED</small></div>';c.style.opacity=1;setTimeout(()=>c.style.opacity=0,1800);updateSkills()}
function updateSkills(){
  let skills=['FLOW '+(level>=2?'ON // +1 DAMAGE':'LOCKED'),'GUARD '+(level>=3?'ON // -20% DAMAGE':'LOCKED'),'RONIN PULSE '+(level>=5?'ON // +25% DAMAGE':'LOCKED')];
  document.getElementById('skillText').innerHTML=skills.map(s=>'<div class="skillline">'+s+'</div>').join('');
}
refreshLoadout();applyGear();
document.getElementById('loadoutBtn').onclick=()=>{const b=document.getElementById('loadout');b.style.display=b.style.display==='block'?'none':'block'};
let encounter=null,turn='free',turnLock=false;
function enterEncounter(e){
  if(encounter||e.dead)return;
  encounter=e;turn='player';turnLock=false;
  const c=document.getElementById('center');
  c.innerHTML='<div class="mission">DUEL STARTED<small>YOUR TURN // SLASH TO ATTACK</small></div>';
  c.style.opacity=1;
  player.position.copy(e.position.clone().add(new THREE.Vector3(0,0,3)));
}
function enemyTurn(){
  if(!encounter||encounter.dead)return;
  turn='enemy';turnLock=true;
  const c=document.getElementById('center');
  c.innerHTML='<div class="mission">ENEMY TURN<small>BRACE // HE ATTACKS NEXT</small></div>';
  c.style.opacity=1;
  setTimeout(()=>{
    if(!encounter||encounter.dead)return;
    const gear=gearStats();
    let incoming=Math.max(4,12-gear.def-(level>=3?2:0));
    hp=Math.max(0,hp-incoming);
    document.getElementById('hp').style.width=(hp/maxHp*100)+'%';
    if(hp<=0){hp=maxHp;document.getElementById('hp').style.width='100%';encounter=null;turn='free';player.position.set(0,0,6);return}
    turn='player';turnLock=false;
    c.innerHTML='<div class="mission">YOUR TURN<small>SLASH TO STRIKE</small></div>';
  },900);
}
addEventListener('keydown',e=>keys[e.key.toLower])
addEventListener('keyup',e=>keys[e.key.toLower]=false);
function slash(){
  if(!started||turn==='enemy'||turnLock)return;
  if(encounter){
    turnLock=true;combo++;document.getElementById('combo').textContent=combo+'X';
    sword.rotation.x=-1.5;setTimeout(()=>sword.rotation.x=-.7,180);
    const gear=gearStats();
    let damage=Math.max(1,1+gear.atk+(level>=2?1:0));
    if(level>=5)damage=Math.ceil(damage*1.25);
    encounter.health-=damage;
    if(encounter.health<=0){
      encounter.dead=true;encounter.rotation.z=-1.2;
      gainXP(40);
      document.getElementById('center').innerHTML='<div class="mission">ENFORCER DEFEATED<small>+40 XP // DUEL COMPLETE</small></div>';document.getElementById('center').style.opacity=1;
      setTimeout(()=>{scene.remove(encounter);document.getElementById('center').style.opacity=0;encounter=null;turn='free';turnLock=false},900);
    }else{enemyTurn()}
  }else{
    sword.rotation.x=-1.5;setTimeout(()=>sword.rotation.x=-.7,180);
  }
}
document.getElementById('attack').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();slash()});
document.getElementById('dash').addEventListener('pointerdown',()=>{const gear=gearStats();const speed=Math.max(1.2,2+gear.spd*.18);player.position.add(new THREE.Vector3(Math.sin(aim),0,Math.cos(aim)).multiplyScalar(speed))});
addEventListener('pointerdown',e=>{if(e.target.closest('#controls,#loadout,#loadoutBtn,#start'))return;if(started&&e.pointerType==='mouse')slash()});
// mobile stick
const stick=document.getElementById('stick'),knob=document.getElementById('knob');let joy={x:0,y:0};stick.addEventListener('pointermove',e=>{if(!stick.hasPointerCapture(e.pointerId))return;const r=stick.getBoundingRect?.()||stick.getBoundingClientRect();let x=e.clientX-(r.left+r.width/2),y=e.clientY-(r.top+r.height/2);const d=Math.hypot(x,y)||1,xs=x/d,ys=y/d;if(d>34){x=xs*34;y=ys*34}knob.style.transform=`translate(${x}px,${y}px)`;joy.x=x/34;joy.y=y/34});
stick.addEventListener('pointerdown',e=>stick.setPointerCapture(e.pointerId));stick.addEventListener('pointerup',()=>{joy.x=joy.y=0;knob.style.transform=''})

let camYaw=0;
document.getElementById('play').onclick=()=>{started=true;document.getElementById('start').style.display='none';const c=document.getElementById('center');c.style.opacity=1;c.style.transform='translate(-50%,-50%) rotate(-2deg)';setTimeout(()=>c.style.opacity=0,2200)};
function update(){requestAnimationFrame(update);const dt=.016;if(started&&turn==='free'){let dx=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0)+joy.x;let dz=(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0)+joy.y;if(dx||dz){const len=Math.hypot(dx,dz)||1;dx/=len;dz/=len;const gear=gearStats();const speed=.13+(gear.spd*.012);player.position.x+=dx*speed;player.position.z+=dz*speed;aim=Math.atan2(dx,dz);player.rotation.y=aim;moving=true}else moving=false;player.position.x=THREE.MathUtils.clamp(player.position.x,-17,17);player.position.z=THREE.MathUtils.clamp(player.position.z,-14,14);if(moving){legs[0].rotation.x=Math.sin(performance.now*.012)*.35;legs[1].rotation.x=-legs[0].rotation.x}else legs.forEach(l=>l.rotation.x=0)}
for(const e of enemies){if(e.dead||encounter)continue;const d=e.position.distanceTo(player.position);if(d<2.2){enterEncounter(e)}else if(d<12){const dir=player.position.clone().sub(e.position).normalize();e.position.addScaledVector(dir,.035);e.lookAt(player.position.x,1.5,player.position.z)}}
const camTarget=player.position.clone().add(new THREE.Vector3(0,5,9));camera.position.lerp(camTarget,.055);camera.lookAt(player.position.x,2,player.position.z);
const live=enemies.filter(e=>!e.dead).length;if(live===0&&!window.__districtCleared){window.__districtCleared=true;document.getElementById('objectiveText').textContent='DISTRICT SECURED';const c=document.getElementById('center');c.innerHTML='<div class="mission">BLOCK CLEARED<small>MOON MARKET // COMPLETE</small></div>';c.style.opacity=1}
renderer.render(scene,camera)}update();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
