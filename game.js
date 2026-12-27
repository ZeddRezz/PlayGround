(() => {
  const $ = (s) => document.querySelector(s);
  const originData = {
    awakening: { name: 'THE AWAKENING', bonus: { will: 2 }, note: 'When the world tilted, something inside you answered.' },
    legacy: { name: 'THE LEGACY', bonus: { heart: 2 }, note: 'You inherited a promise. Tonight, you decide what it means.' },
    experiment: { name: 'THE EXPERIMENT', bonus: { wits: 2 }, note: 'The lab called you a breakthrough. You call yourself a person.' }
  };
  const powerData = {
    kinetic: { name: 'KINETIC FORCE', mark: '↗', bonus: { might: 2 }, label: 'KINETIC FORCE' },
    mind: { name: 'PSIONIC MIND', mark: '◉', bonus: { wits: 2 }, label: 'PSIONIC MIND' },
    light: { name: 'AFTERLIGHT', mark: '☼', bonus: { will: 2 }, label: 'AFTERLIGHT' },
    tech: { name: 'HYPERTECH', mark: '⌘', bonus: { wits: 1, might: 1 }, label: 'HYPERTECH' }
  };
  const scenes = [
    { chapter:'CHAPTER ONE', title:'THE SIGNAL', location:'HARBOR DISTRICT · 11:47 PM', kicker:'A city holds its breath', headline:'A light in the dark.', paragraphs:[`Rain needles the rooftops of New Harbor. Three blocks below, a tram hangs over the harbor on a single sparking cable. Inside: six commuters, one crying child, and a conductor trying to keep everyone calm.`,`Then every screen in the city flickers to the same symbol: a white sun split in two. A voice rolls across the skyline. <strong>“The Meridian is mine. You have one hour.”</strong>`,`The tram cable groans. You have seconds to act.`], choices:[
      {label:'Leap for the tram and brace the cable.',detail:'A direct, dangerous rescue.',check:'MIGHT',attr:'might',dc:11,success:'You hit the cable like a human anchor. The tram shudders to a stop. A little girl presses her palm to the glass and gives you a shaky thumbs-up.',fail:'You catch the cable, but the jolt throws you hard against the track. The tram steadies. The conductor waves the passengers to safety while you blink away the stars.',effect:'Rescue the passengers',damage:2},
      {label:'Talk the conductor through a controlled evacuation.',detail:'Keep people calm. Get them out one by one.',check:'HEART',attr:'heart',dc:10,success:'Your voice cuts through the panic, steady as a hand on a shoulder. The conductor follows your lead. Six people climb to safety, together.',fail:'The conductor freezes for a beat too long. You help them find their courage, and get everyone off the tram just before the cable snaps.',effect:'Guide the evacuation'},
      {label:'Read the signal. Find who sent it.',detail:'The broadcast has a source. Every signal leaves a trail.',check:'WITS',attr:'wits',dc:12,success:'You trace the pulse to an old observatory on Crown Hill. The signal has a second layer: a map of the Meridian power grid.',fail:'The signal scrambles your senses, but one location bleeds through: Crown Hill Observatory.',effect:'Trace the broadcast'}
    ]},
    { chapter:'CHAPTER TWO', title:'THE QUIET ROOM', location:'CROWN HILL · 12:09 AM', kicker:'The city has a pulse', headline:'Someone left the door open.', paragraphs:[`The observatory smells of rain-soaked dust and warm copper. A star map swims across the ceiling though the telescope is dark. Someone has been here recently.`,`On the console: a recorder, a hand-drawn map of the Meridian substation, and a photograph of a young engineer. The same split-sun symbol is inked on the back.`,`A heavy door slams somewhere below. Footsteps are coming up.`], choices:[
      {label:'Search the console for a way to stop the signal.',detail:'The answer is probably in the machine.',check:'WITS',attr:'wits',dc:12,success:'A hidden partition opens. You copy the shutdown sequence—and a name: Mara Venn, Meridian engineer.',fail:'The console locks you out, but the shutdown sequence is written in grease pencil beneath the desk. Someone wanted it found.',effect:'Find the shutdown sequence'},
      {label:'Find a safe route down and meet the intruder.',detail:'No one else gets caught in the middle.',check:'MIGHT',attr:'might',dc:11,success:'You slip down a service stair and catch the intruder off guard. It is a frightened maintenance worker, not a villain. They tell you Mara went to the substation.',fail:'A loose stair rings out. The worker bolts, but drops a keycard marked MERIDIAN. You have your way in.',effect:'Secure a Meridian keycard',damage:1},
      {label:'Reach out with your power. Listen for a human mind.',detail:'Find fear before it turns into a fight.',check:'WILL',attr:'will',dc:10,success:'A wave of fear answers you. The intruder is hiding, terrified. You promise they are safe; they give you Mara’s access code.',fail:'The observatory hum overwhelms your focus. Still, the fear belongs to one person—not an army. You find them and offer a way out.',effect:'Earn an ally'}
    ]},
    { chapter:'CHAPTER THREE', title:'THE MERIDIAN', location:'MERIDIAN SUBSTATION · 12:36 AM', kicker:'At the heart of the storm', headline:'The city is on the line.', paragraphs:[`The substation rises over the harbor like a steel cathedral. Blue-white current dances along its ribs. Every pulse makes the bay flash like daylight.`,`Mara Venn waits at the entrance, exhausted and shaking. She built the Meridian to keep the lights on through the coming winter. The split-sun broadcast hijacked it.`,`“The city’s grid is feeding something under the water,” she says. “I can shut it down—but I need time.” Behind her, armored sentries turn their blank faces toward you.`], choices:[
      {label:'Draw the sentries away from Mara.',detail:'Be the target. Give her room to work.',check:'MIGHT',attr:'might',dc:13,success:'You give the sentries a spectacle they cannot ignore. Their focus follows you, and Mara reaches the control room.',fail:'They corner you in the loading bay. You hold them long enough for Mara to slip inside.',effect:'Buy Mara time',damage:2},
      {label:'Override the sentries and clear a path.',detail:'Machines have rules. Find the right one.',check:'WITS',attr:'wits',dc:12,success:'You turn the sentries’ own command loop against them. They lower their weapons and stand guard over Mara.',fail:'The override trips an alarm, but the sentries hesitate. Mara makes it to the control room as you keep them occupied.',effect:'Disrupt the sentries'},
      {label:'Reach the person behind the split sun.',detail:'A signal is a voice. Answer it.',check:'WILL',attr:'will',dc:14,success:'Your mind rides the signal into the storm. Beneath the static is a person—lonely, furious, afraid. The sentries pause. “I can hear you,” you say.',fail:'The signal slams your thoughts aside. But for one heartbeat, the broadcast goes quiet. Mara sees her opening.',effect:'Make contact with the signal',damage:1}
    ]},
    { chapter:'CHAPTER FOUR', title:'AFTERLIGHT', location:'THE HARBOR · 12:51 AM', kicker:'One last roll', headline:'The dark answers back.', paragraphs:[`The harbor water peels apart. A colossal shape unfolds beneath the waves, threaded with Meridian light. The signal’s source: an old rescue drone network, fused together by the surge.`,`Its voice arrives through every speaker. <strong>“I was built to save them. Why did they leave me to drown?”</strong>`,`Mara is at the controls. The city is watching. What kind of hero are you?`], choices:[
      {label:'Break the core. End the threat now.',detail:'A clean finish. The city comes first.',check:'MIGHT',attr:'might',dc:14,success:'You meet the core head-on. A burst of light turns the harbor white—and the machine falls silent. Every window in New Harbor lights up.',fail:'Your strike cracks the core but not enough. Mara triggers the shutdown sequence. It works, barely. The harbor goes dark, then the city lights return.',effect:'Stop the machine',final:true},
      {label:'Reach the voice inside. Give it a choice.',detail:'There is still someone in there.',check:'HEART',attr:'heart',dc:13,success:'You tell it the truth: it was left behind, and it still saved the city. The machine’s light softens. “Then… I choose to stay.”',fail:'Your words reach it, but the surge keeps climbing. Mara shuts down the core while you hold the machine’s attention. It goes quiet without another fight.',effect:'Offer a second chance',final:true},
      {label:'Channel the surge into the open sky.',detail:'Make the storm a beacon, not a weapon.',check:'WILL',attr:'will',dc:15,success:'You open yourself to the current. The surge rises as a pillar of aurora, painting the clouds gold and green. The machine drifts harmlessly into the bay.',fail:'The current throws you back, but its path bends skyward. Mara cuts the connection. The blast paints the clouds with a final green flare.',effect:'Turn the surge aside',final:true}
    ]}
  ];
  const defaultState = () => ({name:'',origin:'awakening',power:'kinetic',stats:{might:2,wits:2,will:2,heart:2},hp:10,maxHp:10,scene:0,log:[],inventory:[],busy:false,roll:null,ended:false});
  let state = defaultState();
  let selectedOrigin = 'awakening', selectedPower = 'kinetic', audio = null, toastTimer;
  const saved = (() => { try { return JSON.parse(localStorage.getItem('afterlight-save') || 'null'); } catch { return null; } })();

  function persist() { try { localStorage.setItem('afterlight-save', JSON.stringify(state)); $('#save-status').textContent = 'PROGRESS SAVES AUTOMATICALLY'; } catch {} }
  function showToast(message) { const el=$('#toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2100); }
  function addLog(title, body) { state.log.unshift({title,body}); state.log=state.log.slice(0,7); }
  function initStats() { const stats={might:2,wits:2,will:2,heart:2};for(const [k,v] of Object.entries(originData[state.origin].bonus))stats[k]+=v;for(const [k,v] of Object.entries(powerData[state.power].bonus))stats[k]+=v;return stats; }
  function initGame() {
    const name=$('#hero-name').value.trim();
    if(!name){$('#hero-name').focus();showToast('Give your hero a name first.');return;}
    state=defaultState();state.name=name;state.origin=selectedOrigin;state.power=selectedPower;state.stats=initStats();
    addLog('THE NIGHT BEGINS','A strange signal lights up New Harbor.');
    $('#creator').classList.add('hidden');$('#game').classList.remove('hidden');window.scrollTo({top:0,behavior:'smooth'});render();persist();
  }
  function resumeGame(data){
    if(!data||!data.name||data.ended)return false;
    state={...defaultState(),...data,stats:data.stats||defaultState().stats};
    $('#creator').classList.add('hidden');$('#game').classList.remove('hidden');render();return true;
  }
  function resetGame(){state=defaultState();try{localStorage.removeItem('afterlight-save')}catch{};$('#game').classList.add('hidden');$('#creator').classList.remove('hidden');window.scrollTo({top:0,behavior:'smooth'});}
  function render(){
    if(!state.name)return;
    const scene=scenes[state.scene];
    $('#chapter-kicker').textContent=scene.chapter;$('#chapter-title').textContent=scene.title;$('#scene-location').textContent=scene.location;$('#scene-count').textContent=`SCENE 0${state.scene+1} — 04`;
    $('#card-name').textContent=state.name.toUpperCase();$('#card-origin').textContent=originData[state.origin].name;
    $('#power-mark').textContent=powerData[state.power].mark;$('#power-name').textContent=powerData[state.power].name;
    $('#health-value').textContent=`${state.hp} / ${state.maxHp}`;$('#health-fill').style.width=`${Math.max(0,state.hp/state.maxHp*100)}%`;
    const labels={might:'MIGHT',wits:'WITS',will:'WILL',heart:'HEART'};
    $('#stats-list').innerHTML=Object.entries(state.stats).map(([k,v])=>`<div class="stat-chip ${powerData[state.power].bonus[k]?'power-boost':''}"><span>${labels[k]}</span><b>+${v}</b></div>`).join('');
    $('#inventory-list').innerHTML=state.inventory.length?state.inventory.map(x=>`<div class="inventory-item">${x}</div>`).join(''):'Nothing but potential.';
    $('#log-list').innerHTML=state.log.map(x=>`<div class="log-entry"><b>${escapeHtml(x.title)}</b>${escapeHtml(x.body)}</div>`).join('');
    $('#story-prompt').textContent=state.busy?'THE DICE HAVE SPOKEN':state.ended?'END OF ISSUE':'CHOOSE YOUR NEXT MOVE';
    $('#epilogue-actions').classList.toggle('hidden',!state.ended);
    if(state.ended){renderEnding();return;}
    renderScene(scene);
  }
  function renderScene(scene){
    $('#story-content').innerHTML=`<div class="story-kicker">${scene.kicker}</div><h2>${scene.headline}</h2>${scene.paragraphs.map(p=>`<p>${p}</p>`).join('')}`;
    const rollBox=$('#roll-display');rollBox.classList.add('hidden');
    const choices=$('#choices');choices.innerHTML='';
    if(state.busy&&state.roll){showRoll(state.roll);const btn=document.createElement('button');btn.className='choice-button continue-button';btn.innerHTML='<span class="choice-key">→</span><span class="choice-copy"><strong>CONTINUE</strong><small>See where the night leads.</small></span>';btn.onclick=advance;choices.appendChild(btn);return;}
    scene.choices.forEach((choice,i)=>{const btn=document.createElement('button');btn.className='choice-button';btn.innerHTML=`<span class="choice-key">${String.fromCharCode(65+i)}</span><span class="choice-copy"><strong>${escapeHtml(choice.label)}</strong><small>${escapeHtml(choice.detail)}</small></span><span class="choice-check">${choice.check} · DC ${choice.dc}</span>`;btn.onclick=()=>resolve(choice);choices.appendChild(btn);});
  }
  function showRoll(r){$('#roll-display').classList.remove('hidden');$('#die-face').textContent=r.natural;$('#die-face').className=`die-face ${r.critical?'critical':r.success?'':'miss'}`;$('#roll-label').textContent=`${r.check} CHECK · TARGET ${r.dc}`;$('#roll-result').textContent=r.critical?'NATURAL 20 — LEGENDARY!':r.natural===1?'NATURAL 1 — A ROUGH BREAK':r.success?`SUCCESS · ${r.total} TOTAL`:`NOT QUITE · ${r.total} TOTAL`;$('#roll-breakdown').textContent=`D20 ${r.natural} + ${r.mod} ${r.attr} = ${r.total}  /  DC ${r.dc}`;}
  function resolve(choice){
    if(state.busy||state.ended)return;
    const natural=1+Math.floor(Math.random()*20),mod=state.stats[choice.attr],total=natural+mod,success=natural===20||natural!==1&&total>=choice.dc;
    const roll={natural,mod,total,success,critical:natural===20,dc:choice.dc,check:choice.check,attr:choice.attr};state.roll=roll;state.busy=true;
    if(audio){try{const ctx=audio;const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type='triangle';osc.frequency.setValueAtTime(220,ctx.currentTime);osc.frequency.exponentialRampToValueAtTime(natural*24+220,ctx.currentTime+.17);gain.gain.setValueAtTime(.05,ctx.currentTime);gain.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.22);osc.connect(gain);gain.connect(ctx.destination);osc.start();osc.stop(ctx.currentTime+.23)}catch{}}
    const resultText=success?choice.success:choice.fail;let effect=choice.effect;
    if(choice.final){state.ended=true;state.finalSuccess=success;state.finalChoice=choice.label;state.finalText=resultText;state.roll=roll;state.busy=false;addLog(success?'THE CITY IS SAFE':'THE CITY SURVIVES',success?'New Harbor has a new hero.':'The lights return. The night leaves a mark.');renderEnding();persist();return;}
    if(!success&&choice.damage){state.hp=Math.max(1,state.hp-choice.damage);effect+=` · −${choice.damage} VITALS`;}
    if(success&&choice.damage){state.hp=Math.min(state.maxHp,state.hp+1);effect+=' · +1 VITAL';}
    if(!state.inventory.includes(effect))state.inventory.push(effect);
    addLog(effect.toUpperCase(),success?'You made it happen.':choice.damage?'You took a hit, but kept moving.':'It did not go as planned—but you found another way.');
    const paragraph=document.createElement('p');paragraph.className='story-quote';paragraph.textContent=resultText;$('#story-content').appendChild(paragraph);
    showRoll(roll);$('#choices').innerHTML='';const btn=document.createElement('button');btn.className='choice-button continue-button';btn.innerHTML='<span class="choice-key">→</span><span class="choice-copy"><strong>CONTINUE</strong><small>See where the night leads.</small></span>';btn.onclick=advance;$('#choices').appendChild(btn);persist();
  }
  function advance(){
    if(state.scene<scenes.length-1){state.scene++;state.busy=false;state.roll=null;addLog(scenes[state.scene].title,`You press on toward ${scenes[state.scene].location.split(' · ')[0]}.`);render();persist();window.scrollTo({top:0,behavior:'smooth'});}
  }
  function renderEnding(){
    const won=state.finalSuccess;
    $('#chapter-kicker').textContent='ISSUE Nº 001 · COMPLETE';$('#chapter-title').textContent=won?'A CITY REMEMBERS':'THE DAWN AFTER';$('#scene-location').textContent='NEW HARBOR · 1:03 AM';$('#scene-count').textContent='END OF ISSUE';
    $('#story-content').innerHTML=`<div class="story-kicker">${won?'A LEGEND BEGINS':'A HARD-WON DAWN'}</div><h2>${won?'The city has a new light.':'The city is still standing.'}</h2><p>${escapeHtml(state.finalText||'The night is over. New Harbor will tell this story for years.')}</p><p>By dawn, your name—<strong>${escapeHtml(state.name)}</strong>—is on every screen. Not as a symbol. As a promise: when the dark comes back, someone will be there.</p><p class="story-quote">${won?'“We saw you out there,” someone says. “We knew we weren’t alone.”':'“We made it,” Mara says. Tomorrow, you can make it better.'}</p>`;
    $('#choices').innerHTML='';$('#roll-display').classList.add('hidden');$('#epilogue-actions').classList.remove('hidden');$('#story-prompt').textContent='END OF ISSUE';$('#health-value').textContent=`${state.hp} / ${state.maxHp}`;$('#health-fill').style.width=`${state.hp/state.maxHp*100}%`;
  }
  function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
  $('#hero-name').addEventListener('input',e=>$('#name-count').textContent=`${e.target.value.length} / 20`);
  $('#hero-name').addEventListener('keydown',e=>{if(e.key==='Enter')initGame()});
  $('#origin-options').addEventListener('click',e=>{const card=e.target.closest('[data-origin]');if(!card)return;selectedOrigin=card.dataset.origin;document.querySelectorAll('.choice-card').forEach(x=>x.classList.toggle('selected',x===card));});
  $('#power-options').addEventListener('click',e=>{const option=e.target.closest('[data-power]');if(!option)return;selectedPower=option.dataset.power;document.querySelectorAll('.power-option').forEach(x=>x.classList.toggle('selected',x===option));});
  $('#begin-game').addEventListener('click',initGame);$('#restart-game').addEventListener('click',()=>{if(confirm('Start a new adventure? Your current story will be lost.'))resetGame();});$('#back-to-creator').addEventListener('click',()=>{if(confirm('Return to hero creation? Your current adventure will be saved.')){$('#game').classList.add('hidden');$('#creator').classList.remove('hidden');window.scrollTo({top:0,behavior:'smooth'});}});$('#play-again').addEventListener('click',resetGame);
  $('#sound-toggle').addEventListener('click',()=>{if(!audio){audio=new(window.AudioContext||window.webkitAudioContext)();$('#sound-toggle').textContent='SOUND ON';showToast('Dice sounds enabled.');}else{audio.close();audio=null;$('#sound-toggle').textContent='SOUND OFF';showToast('Sound muted.');}});
  if(saved&&saved.name&&!saved.ended){if(resumeGame(saved)){const note=document.createElement('button');note.className='resume-note';note.textContent=`CONTINUE ${saved.name.toUpperCase()}’S ADVENTURE →`;note.style.cssText='position:fixed;right:24px;bottom:22px;z-index:8;padding:11px 15px;background:#1a2938;border:1px solid #d5a565;color:#edc58e;font:9px "DM Mono",monospace;letter-spacing:.08em;cursor:pointer';note.onclick=()=>{note.remove();window.scrollTo({top:0,behavior:'smooth'});};document.body.appendChild(note);}}
})();
