// PokéBattle Screens

function mkGenBtns(){
  return [["TODAS",0],["GEN I",1],["GEN II",2],["GEN III",3],["GEN IV",4],["GEN V",5]].map(function(pair){
    var lbl=pair[0],g=pair[1];
    var a=(G._selGen||0)===g;
      return '<button data-ui-chip="1" data-selected="'+(a?'1':'0')+'" onclick="G._selGen='+g+';render()" style="flex-shrink:0;border:none;cursor:pointer;padding:5px 10px;border-radius:20px;font-size:.65rem;font-weight:800;background:'+(a?'#6366F1':'rgba(255,255,255,.08)')+';color:'+(a?'#fff':'rgba(255,255,255,.5)')+';border:1px solid '+(a?'#6366F1':'transparent')+';white-space:nowrap;box-shadow:'+(a?'0 0 0 1px rgba(99,102,241,.35),0 0 18px rgba(99,102,241,.28)':'none')+';">'+lbl+'</button>';
  }).join("");
}

function uiBtnStyle(tone, extra=""){
  const tones={
    primary:"border:none;cursor:pointer;background:linear-gradient(180deg,#4F8DFF 0%,#1D4ED8 100%);color:#fff;box-shadow:0 10px 24px rgba(37,99,235,.32), inset 0 1px 0 rgba(255,255,255,.18);",
    success:"border:none;cursor:pointer;background:linear-gradient(180deg,#22C55E 0%,#15803D 100%);color:#fff;box-shadow:0 10px 24px rgba(34,197,94,.28), inset 0 1px 0 rgba(255,255,255,.16);",
    warning:"border:none;cursor:pointer;background:linear-gradient(180deg,#F59E0B 0%,#B45309 100%);color:#fff;box-shadow:0 10px 24px rgba(245,158,11,.28), inset 0 1px 0 rgba(255,255,255,.16);",
    danger:"border:none;cursor:pointer;background:linear-gradient(180deg,#EF4444 0%,#B91C1C 100%);color:#fff;box-shadow:0 10px 24px rgba(239,68,68,.24), inset 0 1px 0 rgba(255,255,255,.14);",
    ghost:"cursor:pointer;background:linear-gradient(180deg,rgba(30,41,59,.96),rgba(15,23,42,.98));color:#CFE2FF;border:1px solid rgba(96,165,250,.24);box-shadow:inset 0 1px 0 rgba(255,255,255,.06);",
    slate:"cursor:pointer;background:linear-gradient(180deg,rgba(51,65,85,.95),rgba(30,41,59,.98));color:#E5EEFf;border:1px solid rgba(148,163,184,.18);box-shadow:inset 0 1px 0 rgba(255,255,255,.06);"
  };
  return "font-family:'Rajdhani',sans-serif;font-weight:700;letter-spacing:.05em;border-radius:12px;transition:transform .12s,filter .12s,box-shadow .12s;padding:12px 16px;"+(tones[tone]||tones.ghost)+extra;
}

function getInstantBattleMedals(vd){
  const stats=(vd&&vd.stats)||{};
  const dmgTypes=stats.dmgTypes||{};
  const topType=Object.entries(dmgTypes).sort((a,b)=>b[1]-a[1])[0];
  const medals=[];
  if((stats.critsInBattle||0)>0){
    medals.push({icon:"⚡",name:"Golpe Crítico",desc:`Metiste ${stats.critsInBattle} crítico${stats.critsInBattle>1?'s':''}.`,color:"#F59E0B"});
  }
  if(vd&&vd.isP1Win&&((vd.playerLost||0)===0)){
    medals.push({icon:"💎",name:"Invencible",desc:"Ganaste sin perder ningún Pokémon.",color:"#60A5FA"});
  }
  if(vd&&vd.isP1Win&&((vd.playerLost||0)>=2)){
    medals.push({icon:"🚪",name:"Remontada",desc:"Le diste la vuelta al combate en el momento más duro.",color:"#22C55E"});
  }
  if(vd&&vd.isP1Win&&topType&&topType[0]==="fire"){
    medals.push({icon:"🔥",name:"Rey del Fuego",desc:"Tu ofensiva fue puro fuego de principio a fin.",color:"#EF4444"});
  }
  if(vd&&vd.isP1Win&&((stats.maxHit||0)>=120)){
    medals.push({icon:"💥",name:"Destructor",desc:`Soltaste un golpe de ${stats.maxHit} de daño.`,color:"#F97316"});
  }
  if(vd&&vd.isP1Win&&!vd.usedPotion){
    medals.push({icon:"🛡️",name:"Sin Pociones",desc:"Cerraste el combate sin gastar curación.",color:"#818CF8"});
  }
  if(!medals.length){
    medals.push(vd&&vd.isP1Win
      ? {icon:"🌟",name:"Victoria",desc:"Una victoria más para el álbum del entrenador.",color:"#FCD34D"}
      : {icon:"🫶",name:"Valentía",desc:"No salió esta vez, pero peleaste hasta el final.",color:"#93C5FD"});
  }
  return medals.slice(0,4);
}

const SCREENS={
intro(){
  const b=G.bat,sc=G.scenario;
  const t1=b.t1,t2=b.t2;
  // vmin-based sizes work on both portrait mobile and landscape desktop
  const pkImg="width:min(80px,20vmin);height:min(80px,20vmin)";
  const team1imgs=t1.map(pk=>`
    <div style="text-align:center;flex:1;min-width:0;">
      <img src="${su(pk.id)}" style="${pkImg};object-fit:contain;display:block;margin:0 auto;">
      <div style="color:#fff;font-weight:800;font-size:min(.82rem,3.5vmin);margin-top:4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${pk.name}</div>
      <div style="margin-top:2px;display:flex;flex-wrap:wrap;justify-content:center;gap:2px;">${pk.types.map(t=>bdg(t)).join("")}</div>
    </div>`).join("");
  const team2imgs=t2.map(pk=>`
    <div style="text-align:center;flex:1;min-width:0;">
      <img src="${su(pk.id)}" style="${pkImg};object-fit:contain;display:block;margin:0 auto;">
      <div style="color:#fff;font-weight:800;font-size:min(.82rem,3.5vmin);margin-top:4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${pk.name}</div>
      <div style="margin-top:2px;display:flex;flex-wrap:wrap;justify-content:center;gap:2px;">${pk.types.map(t=>bdg(t)).join("")}</div>
    </div>`).join("");
  startMusic();
  if(typeof initCanvasScene==='function'){setTimeout(()=>initCanvasScene(sc?sc.name:'campo','intro-canvas'),30);}
  return`<div style="position:absolute;inset:0;overflow:hidden;display:flex;flex-direction:column;">
    <canvas id="intro-canvas" style="position:absolute;inset:0;width:100%;height:100%;display:block;"></canvas>
    <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.65) 0%,rgba(0,0,0,.2) 50%,rgba(0,0,0,.75) 100%);"></div>
    <div style="position:relative;z-index:2;flex:1;display:flex;flex-direction:column;justify-content:space-between;padding:min(16px,3%) min(12px,2%);">
      <!-- Title -->
      <div style="text-align:center;flex-shrink:0;">
        <div style="display:inline-block;background:linear-gradient(135deg,#F59E0B,#D97706);color:#fff;font-family:'Roboto',sans-serif;font-weight:700;font-size:min(.95rem,4vmin);padding:7px 20px;border-radius:999px;letter-spacing:.15em;box-shadow:0 4px 20px rgba(245,158,11,.6);">⚡ ¡COMBATE POKÉMON! ⚡</div>
        ${G.mode==="cpu"&&typeof getRivalQuote==="function"?`<div style="margin-top:10px;background:rgba(0,0,0,.5);border:1px solid rgba(255,255,255,.15);border-radius:10px;padding:10px 16px;max-width:280px;margin-left:auto;margin-right:auto;"><div style="font-family:'Roboto',sans-serif;font-size:.7rem;color:rgba(255,255,255,.5);margin-bottom:4px;letter-spacing:.06em;">🤤 RIVAL DICE:</div><div style="font-family:'Roboto',sans-serif;font-size:.82rem;color:#fff;font-style:italic;line-height:1.4;">"${getRivalQuote('before')}"</div></div>`:""}
      </div>
      <!-- Cards - column on portrait, row on landscape -->
      <div style="display:flex;flex-direction:${window.innerWidth<window.innerHeight?"column":"row"};align-items:stretch;flex:1;margin:min(10px,2%) 0;min-height:0;gap:${window.innerWidth<window.innerHeight?"8px":"0"};">
        ${(()=>{
          const portrait=window.innerWidth<window.innerHeight;
          const vsEl=`<div style="${portrait?"display:flex;align-items:center;justify-content:center;flex-shrink:0;padding:4px 0":"width:min(70px,12vmin);flex-shrink:0;display:flex;align-items:center;justify-content:center"}">
            <div style="background:linear-gradient(135deg,#F59E0B,#EF4444);border-radius:50%;width:min(48px,9vmin);height:min(48px,9vmin);display:flex;align-items:center;justify-content:center;box-shadow:0 0 30px rgba(245,158,11,.9);border:2px solid rgba(255,255,255,.4);animation:vsSlam .7s cubic-bezier(.175,.885,.32,1.275) .7s both;">
              <span style="font-family:'Rajdhani',sans-serif;font-weight:700;font-size:min(1.4rem,5.5vmin);color:#fff;">VS</span>
            </div>
          </div>`;
          const card1=`<div style="flex:1;min-width:0;${portrait?"min-height:0":"height:100%"};animation:p1Slide .5s ease .2s both;">
            <div style="background:rgba(0,0,0,.68);backdrop-filter:blur(14px);border-radius:14px;border:2px solid rgba(255,200,50,.5);padding:10px 12px;height:100%;box-sizing:border-box;display:flex;${portrait?"flex-direction:row;align-items:center;gap:10px":"flex-direction:column"}">
              <div style="${portrait?"flex-shrink:0":"margin-bottom:8px"};display:flex;align-items:center;gap:6px;${portrait?"":"flex-shrink:0"}">
                <span style="font-size:min(1.2rem,5vmin);">${A[G.p1.avatar]}</span>
                <div><div style="color:#FCD34D;font-weight:900;font-size:min(.95rem,4vmin);white-space:nowrap;">${G.p1.name}</div>
                <div style="color:rgba(255,255,255,.45);font-family:'Roboto',sans-serif;font-size:min(.6rem,2.4vmin);font-weight:600;letter-spacing:.04em;">ENTRENADOR</div></div>
              </div>
              <div style="display:flex;gap:${portrait?"8px":"4px"};align-items:center;${portrait?"flex:1;justify-content:space-around":"flex:1;align-items:flex-end"}">${team1imgs}</div>
            </div>
          </div>`;
          const card2=`<div style="flex:1;min-width:0;${portrait?"min-height:0":"height:100%"};animation:p2Slide .5s ease .2s both;">
            <div style="background:rgba(0,0,0,.68);backdrop-filter:blur(14px);border-radius:14px;border:2px solid rgba(96,165,250,.5);padding:10px 12px;height:100%;box-sizing:border-box;display:flex;${portrait?"flex-direction:row;align-items:center;gap:10px":"flex-direction:column"}">
              <div style="${portrait?"flex-shrink:0":"margin-bottom:8px;justify-content:flex-end"};display:flex;align-items:center;gap:6px;${portrait?"":"flex-shrink:0;flex-direction:row-reverse"}">
                <span style="font-size:min(1.2rem,5vmin);">${A[G.p2.avatar]}</span>
                <div style="${portrait?"":"text-align:right"}"><div style="color:#93C5FD;font-weight:900;font-size:min(.95rem,4vmin);white-space:nowrap;">${G.p2.name}</div>
                <div style="color:rgba(255,255,255,.45);font-family:'Roboto',sans-serif;font-size:min(.6rem,2.4vmin);font-weight:600;letter-spacing:.04em;">${G.p2.isCPU?"CPU":"ENTRENADOR"}</div></div>
              </div>
              <div style="display:flex;gap:${portrait?"8px":"4px"};align-items:center;${portrait?"flex:1;justify-content:space-around":"flex:1;align-items:flex-end"}">${team2imgs}</div>
            </div>
          </div>`;
          return card1+vsEl+card2;
        })()}
      </div>
      <!-- Bottom -->
      <div style="text-align:center;display:flex;flex-direction:column;align-items:center;gap:10px;flex-shrink:0;">
        <div style="background:rgba(0,0,0,.55);color:rgba(255,255,255,.65);font-size:min(.7rem,3vmin);font-weight:700;padding:3px 12px;border-radius:999px;letter-spacing:.08em;">${_scLabels[sc.name]||sc.name}</div>
        <button onclick="sfxMenu();go('battle')" style="border:none;cursor:pointer;background:linear-gradient(135deg,#22C55E,#15803D);color:#fff;font-family:'Roboto',sans-serif;font-weight:700;font-size:min(.95rem,4vmin);padding:13px min(40px,8vmin);border-radius:999px;box-shadow:0 4px 25px rgba(34,197,94,.6);letter-spacing:.08em;transition:transform .1s;animation:battleIntro .6s ease 1.2s both;" onpointerdown="this.style.transform='scale(.94)'" onpointerup="this.style.transform='scale(1)'">⚔️ ¡INICIAR BATALLA!</button>
      </div>
    </div>
  </div>`;
},
  intro(){
    const b=G.bat,sc=G.scenario;
    const t1=b.t1,t2=b.t2;
    const portrait=window.innerWidth<window.innerHeight;
    const trainerCard=(player,isCpu,accent)=>{
      const badge=!isCpu&&player&&player.trainerId&&typeof trainerAvatarHtml==="function"
        ?trainerAvatarHtml(player.trainerId,62)
        :`<div style="width:62px;height:62px;border-radius:20px;background:linear-gradient(145deg,${accent},#0F172A);display:flex;align-items:center;justify-content:center;font-size:1.6rem;color:#fff;box-shadow:0 12px 28px rgba(0,0,0,.35),0 0 22px ${accent}33;">${isCpu?'🤖':'🧑'}</div>`;
      return `<div style="display:flex;align-items:center;gap:12px;min-width:0;">${badge}<div style="min-width:0;">
        <div style="font-family:'Rajdhani',sans-serif;font-weight:700;font-size:min(1.45rem,4.8vmin);letter-spacing:.04em;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${player.name}</div>
        <div style="font-family:'Roboto',sans-serif;font-size:min(.72rem,2.3vmin);font-weight:700;letter-spacing:.12em;color:${isCpu?'#93C5FD':'#FCD34D'};">${isCpu?'RIVAL CPU':'ENTRENADOR'}</div>
      </div></div>`;
    };
    const monCard=(pk,accent)=>`<div style="position:relative;border-radius:20px;padding:14px 10px 12px;background:linear-gradient(180deg,rgba(255,255,255,.05),rgba(255,255,255,.02));border:1px solid rgba(255,255,255,.08);box-shadow:0 12px 28px rgba(0,0,0,.18),inset 0 1px 0 rgba(255,255,255,.05);overflow:hidden;text-align:center;">
      <div style="position:absolute;top:-10px;left:50%;transform:translateX(-50%);width:84%;height:58%;background:radial-gradient(circle,${accent}22 0%,transparent 70%);pointer-events:none;"></div>
      <div style="height:min(158px,25vh);display:flex;align-items:flex-end;justify-content:center;position:relative;z-index:1;">
        <img src="${su(pk.id)}" style="width:min(138px,24vmin);height:min(138px,24vmin);object-fit:contain;filter:drop-shadow(0 16px 26px ${accent}55);">
      </div>
      <div style="position:relative;z-index:1;">
        <div style="font-family:'Rajdhani',sans-serif;font-weight:700;font-size:min(1.12rem,3.8vmin);color:#fff;line-height:1.05;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${pk.name}</div>
        <div style="display:flex;justify-content:center;gap:4px;flex-wrap:wrap;margin-top:7px;">${pk.types.map(t=>bdg(t)).join("")}</div>
      </div>
    </div>`;
    const quote=G.mode==="cpu"&&typeof getRivalQuote==="function"?getRivalQuote("before"):"";
    const leftMons=t1.map(pk=>monCard(pk,"#F59E0B")).join("");
    const rightMons=t2.map(pk=>monCard(pk,"#3B82F6")).join("");
    startMusic();
    if(typeof initCanvasScene==='function'){setTimeout(()=>initCanvasScene(sc?sc.name:'campo','intro-canvas'),30);}
    return `<div style="position:absolute;inset:0;overflow:hidden;display:flex;flex-direction:column;background:#020617;">
      <canvas id="intro-canvas" style="position:absolute;inset:0;width:100%;height:100%;display:block;"></canvas>
      <div style="position:absolute;inset:0;background:
        radial-gradient(circle at 50% 12%,rgba(245,158,11,.18) 0%,transparent 24%),
        radial-gradient(circle at 50% 88%,rgba(59,130,246,.2) 0%,transparent 32%),
        linear-gradient(180deg,rgba(2,6,23,.7) 0%,rgba(2,6,23,.18) 26%,rgba(0,0,0,.72) 100%);"></div>
      <div style="position:relative;z-index:2;flex:1;display:flex;flex-direction:column;justify-content:space-between;padding:min(18px,3.2%) min(12px,2.2%);">
        <div style="text-align:center;">
          <div style="display:inline-flex;align-items:center;gap:10px;background:linear-gradient(135deg,#F59E0B,#EA580C);color:#fff;font-family:'Rajdhani',sans-serif;font-weight:700;font-size:min(1rem,4vmin);padding:10px 28px;border-radius:999px;letter-spacing:.12em;box-shadow:0 14px 34px rgba(245,158,11,.35),inset 0 1px 0 rgba(255,255,255,.22);">⚡ COMBATE POKÉMON ⚡</div>
          ${quote?`<div style="margin:16px auto 0;max-width:min(600px,94%);background:linear-gradient(180deg,rgba(8,15,28,.96),rgba(4,9,19,.92));border:1px solid rgba(239,68,68,.22);border-radius:22px;padding:14px 18px;box-shadow:0 18px 44px rgba(0,0,0,.34),inset 0 1px 0 rgba(255,255,255,.06);">
            <div style="display:flex;align-items:center;justify-content:center;gap:8px;margin-bottom:8px;">
              <span style="display:inline-flex;width:30px;height:30px;border-radius:50%;align-items:center;justify-content:center;background:linear-gradient(135deg,#EF4444,#7C2D12);box-shadow:0 0 18px rgba(239,68,68,.3);font-size:.95rem;">🎙️</span>
              <span style="font-family:'Rajdhani',sans-serif;font-weight:700;font-size:min(.98rem,3.4vmin);letter-spacing:.1em;color:#FCA5A5;">RIVAL DICE</span>
            </div>
            <div style="font-family:'Roboto',sans-serif;font-size:min(1rem,3.45vmin);color:#fff;font-style:italic;line-height:1.55;text-shadow:0 2px 10px rgba(0,0,0,.42);">"${quote}"</div>
          </div>`:""}
        </div>
        <div style="display:grid;grid-template-columns:${portrait?'1fr':'1fr auto 1fr'};align-items:stretch;gap:${portrait?'14px':'18px'};flex:1;margin:min(14px,2.5%) 0;min-height:0;">
          <div style="animation:p1Slide .5s ease .2s both;">
            <div style="height:100%;background:linear-gradient(180deg,rgba(12,18,32,.88),rgba(5,10,20,.92));border:2px solid rgba(245,158,11,.42);border-radius:26px;padding:14px 14px 18px;box-shadow:0 22px 44px rgba(0,0,0,.34),inset 0 1px 0 rgba(255,255,255,.05);display:flex;flex-direction:column;">
              ${trainerCard(G.p1,false,'#F59E0B')}
              <div style="flex:1;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:14px;">${leftMons}</div>
            </div>
          </div>
          <div style="${portrait?'display:flex;justify-content:center;align-items:center;min-height:92px;':'width:min(116px,14vmin);display:flex;justify-content:center;align-items:center;'}">
            <div style="position:relative;display:flex;align-items:center;justify-content:center;">
              <div style="position:absolute;width:min(114px,15vmin);height:min(114px,15vmin);border-radius:50%;background:radial-gradient(circle,rgba(245,158,11,.28) 0%,transparent 70%);filter:blur(8px);"></div>
              <div style="width:min(90px,12vmin);height:min(90px,12vmin);border-radius:50%;background:radial-gradient(circle at 30% 28%,rgba(255,255,255,.34) 0%,transparent 28%),linear-gradient(135deg,#F59E0B,#EF4444);display:flex;align-items:center;justify-content:center;border:3px solid rgba(255,255,255,.22);box-shadow:0 0 0 12px rgba(245,158,11,.08),0 0 38px rgba(245,158,11,.42);animation:vsSlam .7s cubic-bezier(.175,.885,.32,1.275) .45s both;">
                <span style="font-family:'Rajdhani',sans-serif;font-weight:700;font-size:min(2rem,5.8vmin);color:#fff;letter-spacing:.06em;text-shadow:0 3px 12px rgba(0,0,0,.35);">VS</span>
              </div>
            </div>
          </div>
          <div style="animation:p2Slide .5s ease .2s both;">
            <div style="height:100%;background:linear-gradient(180deg,rgba(12,18,32,.88),rgba(5,10,20,.92));border:2px solid rgba(96,165,250,.42);border-radius:26px;padding:14px 14px 18px;box-shadow:0 22px 44px rgba(0,0,0,.34),inset 0 1px 0 rgba(255,255,255,.05);display:flex;flex-direction:column;">
              ${trainerCard(G.p2,!G.p2.trainerId,'#3B82F6')}
              <div style="flex:1;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:14px;">${rightMons}</div>
            </div>
          </div>
        </div>
        <div style="text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px;">
          <div style="display:inline-flex;align-items:center;gap:8px;background:rgba(2,6,23,.72);border:1px solid rgba(255,255,255,.1);color:rgba(255,255,255,.72);font-family:'Rajdhani',sans-serif;font-weight:700;font-size:min(.8rem,3vmin);padding:6px 16px;border-radius:999px;letter-spacing:.12em;box-shadow:inset 0 1px 0 rgba(255,255,255,.05);">ARENA • ${(_scLabels[sc.name]||sc.name).toUpperCase()}</div>
          <button onclick="sfxMenu();go('battle')" style="border:none;cursor:pointer;background:linear-gradient(135deg,#4F8DFF,#1D4ED8 56%,#2563EB);color:#fff;font-family:'Rajdhani',sans-serif;font-weight:700;font-size:min(1.18rem,4.5vmin);padding:16px min(54px,11vmin);border-radius:20px;box-shadow:0 16px 38px rgba(37,99,235,.36),inset 0 1px 0 rgba(255,255,255,.24);letter-spacing:.08em;transition:transform .1s,filter .1s;animation:battleIntro .6s ease 1s both;" onpointerdown="this.style.transform='scale(.96)';this.style.filter='brightness(.94)'" onpointerup="this.style.transform='scale(1)';this.style.filter='brightness(1)'">⚔️ INICIAR BATALLA</button>
        </div>
      </div>
    </div>`;
  },
  title(){
  const hs=gs().length>0;
  let stars="";for(let i=0;i<28;i++){const x=Math.random()*100,y=Math.random()*100,s=1+Math.random()*3,d=2+Math.random()*4,dl=Math.random()*3;stars+=`<div style="position:absolute;left:${x}%;top:${y}%;width:${s}px;height:${s}px;background:#fff;border-radius:50%;animation:twinkle ${d}s ease-in-out ${dl}s infinite;"></div>`;}
    // Animated silhouette system
  const silIds=[6,25,150,149,130,143,94,131,59,68,65,135,196,248,445,448,571,637,643,644];
  const sil=silIds[Math.floor(Math.random()*silIds.length)];
  const silName=(PKS.find(p=>p.id===sil)||{name:'charizard'}).name.toLowerCase().replace(/[^a-z0-9]/g,'-').replace(/-+/g,'-').replace(/-$/,'');
  const silUrl="https://img.pokemondb.net/sprites/black-white/anim/normal/"+silName+".gif";
  // Second silhouette
  const sil2Ids=[3,9,154,157,160,254,257,260,384,383,382,487,491,492,493];
  const sil2=sil2Ids[Math.floor(Math.random()*sil2Ids.length)];
  const sil2Name=(PKS.find(p=>p.id===sil2)||{name:'venusaur'}).name.toLowerCase().replace(/[^a-z0-9]/g,'-').replace(/-+/g,'-').replace(/-$/,'');
  const sil2Url="https://img.pokemondb.net/sprites/black-white/anim/normal/"+sil2Name+".gif";
  return`<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:linear-gradient(160deg,#0F172A,#1E3A5F,#1E40AF);overflow:hidden;">
    <!-- Animated silhouettes background -->
    <div style="position:absolute;left:-5%;bottom:8%;z-index:0;opacity:.18;filter:brightness(0) invert(1);transform:scaleX(-1);animation:idleBreath 3s ease-in-out infinite;">
      <img src="${silUrl}" style="width:min(220px,55vw);height:auto;" onerror="this.style.display='none'">
    </div>
    <div style="position:absolute;right:-5%;bottom:5%;z-index:0;opacity:.15;filter:brightness(0) invert(1);animation:idleBreath2 3.5s ease-in-out infinite;">
      <img src="${sil2Url}" style="width:min(180px,45vw);height:auto;" onerror="this.style.display='none'">
    </div>
    ${stars}
    <div style="display:flex;flex-direction:column;align-items:center;z-index:1;padding:0 28px;width:100%;max-width:400px;">
      <div style="position:relative;margin-bottom:16px;">
        <div style="position:absolute;inset:-14px;border-radius:50%;background:radial-gradient(circle,rgba(204,0,0,.22),transparent 70%);animation:pulseGlow 2s ease-in-out infinite;pointer-events:none;"></div>
        <div style="animation:spin 12s linear infinite;filter:drop-shadow(0 0 18px rgba(204,0,0,.7));">${POKEBALL}</div>
      </div>
      <div style="text-align:center;margin-bottom:5px;">
        <div style="font-family:'Rajdhani',sans-serif;font-weight:700;font-size:clamp(2.6rem,10vw,4.2rem);line-height:.95;letter-spacing:.05em;background:linear-gradient(180deg,#FFDE00 0%,#FFC107 45%,#FF9800 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(2px 3px 0 rgba(0,0,0,.9)) drop-shadow(-1px -1px 0 rgba(0,0,0,.9));">POKÉBATTLE</div>
        <div style="font-family:'Rajdhani',sans-serif;font-size:clamp(.85rem,3.5vw,1.1rem);color:#fff;letter-spacing:.5em;font-weight:700;text-shadow:1px 1px 0 #000;margin-top:2px;margin-left:.5em;">GENERACIÓN I</div>
      </div>
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:24px;width:min(220px,70vw);">
        <div style="flex:1;height:2px;background:linear-gradient(90deg,transparent,#FFDE00);border-radius:2px;"></div>
        <span style="font-size:.8rem;">⚡</span>
        <div style="flex:1;height:2px;background:linear-gradient(90deg,#FFDE00,transparent);border-radius:2px;"></div>
      </div>
      <div style="display:flex;flex-direction:column;gap:14px;width:100%;">
        <button class="btn" style="background:linear-gradient(135deg,#3B82F6,#1D4ED8);font-size:1.15rem;padding:18px;box-shadow:0 4px 20px rgba(59,130,246,.5);" onclick="sfxMenu();go('mode')">🎮 Nueva Partida</button>
        <button class="btn" style="background:${hs?"linear-gradient(135deg,#8B5CF6,#6D28D9)":"#1E293B"};" onclick="sfxMenu();oSaves('load')" ${hs?"":"disabled"}>💾 Cargar Partida</button>
        <button class="btn" style="background:${hs?"linear-gradient(135deg,#475569,#1E293B)":"#1E293B"};" onclick="sfxMenu();oSaves('del')" ${hs?"":"disabled"}>🗑️ Borrar Partidas</button>
        <!-- Settings row -->
        <div style="display:flex;gap:10px;margin-top:4px;">
          <button onclick="toggleMusic()" style="flex:1;border:none;cursor:pointer;border-radius:10px;padding:12px 8px;font-family:'Roboto',sans-serif;font-weight:700;font-size:.9rem;background:${CFG.music?"rgba(34,197,94,.2)":"rgba(255,255,255,.06)"};border:2px solid ${CFG.music?"#22C55E":"rgba(255,255,255,.12)"};color:${CFG.music?"#22C55E":"rgba(255,255,255,.4)"};transition:all .15s;">
            ${CFG.music?"🎵":"🔇"} Música
          </button>
          <button onclick="toggleSfx()" style="flex:1;border:none;cursor:pointer;border-radius:10px;padding:12px 8px;font-family:'Roboto',sans-serif;font-weight:700;font-size:.9rem;background:${CFG.sfx?"rgba(59,130,246,.2)":"rgba(255,255,255,.06)"};border:2px solid ${CFG.sfx?"#3B82F6":"rgba(255,255,255,.12)"};color:${CFG.sfx?"#3B82F6":"rgba(255,255,255,.4)"};transition:all .15s;">
            ${CFG.sfx?"🔊":"🔕"} Efectos
          </button>
        </div>
        <div style="position:relative;margin-top:10px;background:linear-gradient(160deg,rgba(10,20,45,.96),rgba(30,58,95,.88));border:1px solid rgba(255,222,0,.24);border-radius:18px;padding:16px 16px 14px;box-shadow:0 18px 44px rgba(0,0,0,.28), inset 0 1px 0 rgba(255,255,255,.06);overflow:hidden;">
          <div style="position:absolute;right:-22px;top:-26px;width:108px;height:108px;border-radius:50%;background:radial-gradient(circle,rgba(255,222,0,.22) 0%,transparent 72%);pointer-events:none;"></div>
          <div style="position:absolute;left:-18px;bottom:-24px;width:84px;height:84px;border-radius:50%;background:radial-gradient(circle,rgba(59,130,246,.22) 0%,transparent 72%);pointer-events:none;"></div>
          <div style="font-family:'Rajdhani',sans-serif;font-size:.78rem;font-weight:700;letter-spacing:.16em;color:#FCD34D;margin-bottom:8px;text-transform:uppercase;">Créditos de Aventura</div>
          <div style="font-family:'Rajdhani',sans-serif;font-size:1rem;font-weight:700;color:#fff;line-height:1.15;margin-bottom:6px;">Hecho por Alberto con ayuda de la IA</div>
          <div style="font-family:'Roboto',sans-serif;font-size:.78rem;color:rgba(255,255,255,.82);line-height:1.45;">Una aventura creada con muchísimo cariño para Álvaro, celebrando su noveno cumpleaños con Pokémon, emoción y un recuerdo para toda la vida.</div>
          <div style="margin-top:10px;font-family:'Roboto',sans-serif;font-size:.68rem;color:rgba(255,255,255,.46);letter-spacing:.04em;">Creado por y para un pequeño entrenador que merecía su propio juego.</div>
        </div>
        <div style="text-align:center;margin-top:8px;color:rgba(255,255,255,.25);font-size:.7rem;letter-spacing:.15em;font-family:'Roboto',monospace;font-weight:700;">v9.3.4</div>
      </div>
    </div>
  </div>`;
},
mode(){
  const activeProf=typeof getActiveProfile==="function"?getActiveProfile():null;
  let sparks="";
  for(let i=0;i<16;i++){
    const x=Math.random()*100,y=Math.random()*100,d=1.5+Math.random()*3,dl=Math.random()*4,sz=1+Math.random()*2.5;
    const col=["#EF4444","#F59E0B","#A855F7","#3B82F6"][i%4];
    sparks+=`<div style="position:absolute;left:${x}%;top:${y}%;width:${sz}px;height:${sz}px;background:${col};border-radius:50%;animation:twinkle ${d}s ease-in-out ${dl}s infinite;opacity:.5;"></div>`;
  }
  const cpuDiff=`
    <div style="margin-top:14px;padding-top:12px;border-top:1px solid rgba(255,255,255,.08);">
      <div style="font-family:'Roboto',sans-serif;font-size:.66rem;color:rgba(255,255,255,.35);letter-spacing:.14em;margin-bottom:8px;">DIFICULTAD CPU</div>
      <div style="display:flex;gap:6px;">
        ${["easy","normal","hard"].map(d=>{
          const labels={easy:"😊 FÁCIL",normal:"⚔ NORMAL",hard:"💀 DIFÍCIL"};
          const cols={easy:"#22C55E",normal:"#3B82F6",hard:"#EF4444"};
          const active=G.diff===d;
          return`<button data-cpu-diff="${d}" data-selected="${active?'1':'0'}" onclick="event.stopPropagation();G.diff='${d}';render()" style="flex:1;border:none;cursor:pointer;padding:10px 4px;border-radius:10px;font-family:'Roboto',sans-serif;font-size:.72rem;font-weight:700;background:${active?`linear-gradient(180deg,${cols[d]}33,${cols[d]}18)`:'rgba(255,255,255,.05)'};border:1px solid ${active?cols[d]:'rgba(255,255,255,.08)'};color:${active?cols[d]:'rgba(255,255,255,.45)'};box-shadow:${active?'0 0 0 1px '+cols[d]+'33 inset, 0 8px 18px rgba(15,23,42,.28)':'none'};">${labels[d]}</button>`;
        }).join("")}
      </div>
    </div>`;
  return`<div style="position:absolute;inset:0;overflow:hidden;background:radial-gradient(ellipse at 50% 30%,#0F172A 0%,#1E3A5F 80%);">
    ${sparks}
    <button onclick="sfxMenu();go('title')" style="position:absolute;top:16px;left:16px;z-index:10;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.15);color:rgba(255,255,255,.7);font-size:.85rem;cursor:pointer;font-weight:800;padding:8px 16px;border-radius:6px;font-family:'Roboto',sans-serif;font-weight:700;letter-spacing:.04em;">← ATRÁS</button>
    <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;">
      <div style="width:100%;max-width:480px;">
        <div style="text-align:center;margin-bottom:32px;">
          <div style="font-size:min(64px,18vw);line-height:1;margin-bottom:12px;filter:drop-shadow(0 0 24px #3B82F6);">⚔️</div>
          <div style="font-family:'Rajdhani',Impact,sans-serif;font-size:min(2.2rem,7.5vw);color:#fff;font-weight:700;letter-spacing:.12em;text-shadow:0 0 30px rgba(239,68,68,.6);">MODO DE JUEGO</div>
          <div style="width:80px;height:3px;background:linear-gradient(90deg,#3B82F6,#60A5FA);margin:10px auto 0;border-radius:2px;box-shadow:0 0 12px #3B82F6;"></div>
        </div>
        ${activeProf?`<div style="margin-bottom:18px;background:linear-gradient(135deg,rgba(59,130,246,.14),rgba(168,85,247,.12));border:1px solid rgba(96,165,250,.2);border-radius:18px;padding:14px 16px;display:flex;align-items:center;gap:12px;box-shadow:0 18px 36px rgba(0,0,0,.22);">
          ${typeof trainerAvatarHtml==="function"?trainerAvatarHtml(activeProf.trainerId||'red',56):`<div style="width:56px;height:56px;border-radius:999px;background:#3B82F6;"></div>`}
          <div style="flex:1;min-width:0;text-align:left;">
            <div style="font-family:'Rajdhani',sans-serif;font-size:1.15rem;color:#fff;font-weight:700;line-height:1;">${activeProf.name}</div>
            <div style="font-family:'Roboto',sans-serif;font-size:.7rem;color:rgba(255,255,255,.45);margin-top:4px;">Perfil activo. Este entrenador se usará al jugar contra CPU.</div>
          </div>
          <button onclick="sfxMenu();go('profiles')" style="border:none;cursor:pointer;background:rgba(255,255,255,.08);color:#fff;border:1px solid rgba(255,255,255,.12);border-radius:10px;padding:10px 12px;font-family:'Roboto',sans-serif;font-size:.72rem;font-weight:700;">CAMBIAR</button>
        </div>`:''}
        <div style="display:flex;flex-direction:column;gap:12px;">
          <div onclick="sfxMenu();sMode('cpu')" style="cursor:pointer;background:rgba(255,255,255,.04);border:1px solid rgba(59,130,246,.35);border-radius:14px;padding:20px 20px;transition:all .15s;" onpointerdown="this.style.background='rgba(59,130,246,.15)';this.style.boxShadow='0 0 30px rgba(59,130,246,.3)'" onpointerup="this.style.background='rgba(255,255,255,.04)';this.style.boxShadow='none'">
            <div style="display:flex;align-items:flex-start;gap:16px;">
              <div style="font-size:min(2.8rem,10vw);flex-shrink:0;filter:drop-shadow(0 0 10px #3B82F6);">🤖</div>
              <div style="flex:1;min-width:0;">
                <div style="font-family:'Roboto',sans-serif;font-size:min(1.1rem,4.5vw);color:#fff;font-weight:700;letter-spacing:.06em;">VS CPU</div>
                <div style="font-size:min(.8rem,3vw);color:rgba(255,255,255,.45);margin-top:3px;font-weight:600;">Desafía a la Inteligencia Artificial</div>
                <div style="margin-top:6px;display:flex;gap:4px;">
                  <span style="background:rgba(59,130,246,.25);color:#60A5FA;font-family:'Roboto',sans-serif;font-size:.6rem;font-weight:700;padding:2px 8px;border-radius:4px;letter-spacing:.04em;border:1px solid rgba(59,130,246,.3);">1 JUGADOR</span>
                </div>
              </div>
              <div style="margin-left:auto;color:rgba(255,255,255,.3);font-size:1.4rem;align-self:center;">›</div>
            </div>
            ${cpuDiff}
          </div>
          <div onclick="sfxMenu();sMode('pvp')" style="cursor:pointer;background:rgba(255,255,255,.04);border:1px solid rgba(59,130,246,.4);border-radius:14px;padding:20px 20px;text-align:left;display:flex;align-items:center;gap:16px;transition:all .15s;" onpointerdown="this.style.background='rgba(59,130,246,.15)';this.style.boxShadow='0 0 30px rgba(59,130,246,.3)'" onpointerup="this.style.background='rgba(255,255,255,.04)';this.style.boxShadow='none'">
            <div style="font-size:min(2.8rem,10vw);flex-shrink:0;filter:drop-shadow(0 0 10px #3B82F6);">👥</div>
            <div>
              <div style="font-family:'Roboto',sans-serif;font-size:min(1.1rem,4.5vw);color:#fff;font-weight:700;letter-spacing:.06em;">VS JUGADOR</div>
              <div style="font-size:min(.8rem,3vw);color:rgba(255,255,255,.45);margin-top:3px;font-weight:600;">Batalla local en el mismo dispositivo</div>
              <div style="margin-top:6px;display:flex;gap:4px;">
                <span style="background:rgba(59,130,246,.25);color:#3B82F6;font-family:'Roboto',sans-serif;font-size:.6rem;font-weight:700;padding:2px 8px;border-radius:4px;letter-spacing:.04em;border:1px solid rgba(59,130,246,.3);">2 JUGADORES</span>
              </div>
            </div>
            <div style="margin-left:auto;color:rgba(255,255,255,.3);font-size:1.4rem;">›</div>
          </div>
        </div>
      </div>
    </div>
  </div>`;
},
create(){
  const s=G.cstep,av=s===1?G.av1:G.av2;
  const activeProf=typeof getActiveProfile==="function"?getActiveProfile():null;
  const isP2=s===2;
  const accentCol=isP2?'#818CF8':'#3B82F6';
  const accentGlow=isP2?'rgba(129,140,248,.6)':'rgba(59,130,246,.6)';
  const accentGrad=isP2?'linear-gradient(135deg,#818CF8,#4F46E5)':'linear-gradient(135deg,#3B82F6,#1D4ED8)';
  const title=isP2?"JUGADOR 2 LOCAL":G.mode==="cpu"?"ELIGE TU ENTRENADOR":"JUGADOR 1";
  const btnLabel=s===1&&G.mode==="pvp"?"JUGADOR 2 →":"ELEGIR POKÉMON";
  const avs=A.map((a,i)=>{
    const sel=av===i;
    return`<button onclick="sfxSel();sAv(${i})" style="font-size:min(28px,7vw);padding:10px 4px;border-radius:10px;border:2px solid ${sel?accentCol:"rgba(255,255,255,.1)"};background:${sel?"rgba(255,255,255,.12)":"rgba(255,255,255,.04)"};cursor:pointer;transition:all .12s;transform:${sel?"scale(1.15)":"scale(1)"};box-shadow:${sel?"0 0 16px "+accentGlow:"none"};">${a}</button>`;
  }).join("");
  // Shooting sparks background
  let sparks="";
  for(let i=0;i<12;i++){
    const x=Math.random()*100,d=1.5+Math.random()*3,dl=Math.random()*4,sz=1+Math.random()*2;
    sparks+=`<div style="position:absolute;left:${x}%;top:${Math.random()*100}%;width:${sz}px;height:${sz}px;background:${accentCol};border-radius:50%;animation:twinkle ${d}s ease-in-out ${dl}s infinite;opacity:.6;"></div>`;
  }
  return`<div style="position:absolute;inset:0;overflow:hidden;background:radial-gradient(ellipse at 50% 0%,${isP2?'#1a0a3e':'#0F172A'} 0%,#1E3A5F 80%);">
    ${sparks}
    <!-- Back button -->
    <button onclick="sfxMenu();${s===2?"bkCreate()":"go('mode')"}" style="position:absolute;top:16px;left:16px;z-index:10;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.15);color:rgba(255,255,255,.7);font-size:.85rem;cursor:pointer;font-weight:800;padding:8px 16px;border-radius:6px;font-family:'Roboto',sans-serif;font-weight:700;letter-spacing:.04em;">← ATRÁS</button>
    <!-- Main card -->
    <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:16px;">
      <div style="width:100%;max-width:400px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);border-radius:16px;padding:24px 20px;backdrop-filter:blur(20px);box-shadow:0 0 60px ${accentGlow},inset 0 1px 0 rgba(255,255,255,.1);">
        <!-- Avatar big display -->
        <div style="text-align:center;margin-bottom:20px;">
          <div style="font-size:min(72px,18vw);line-height:1;margin-bottom:8px;filter:drop-shadow(0 0 20px ${accentCol});">${A[av]}</div>
          <div style="font-family:'Rajdhani',Impact,sans-serif;font-size:min(1.5rem,5.5vw);color:#fff;font-weight:700;letter-spacing:.12em;text-shadow:0 0 20px ${accentCol};">${title}</div>
          <div style="width:60px;height:3px;background:${accentCol};margin:8px auto 0;box-shadow:0 0 12px ${accentCol};border-radius:2px;"></div>
        </div>
        <!-- Name input -->
        <div style="margin-bottom:18px;">
          <div style="font-family:'Roboto',sans-serif;font-weight:700;font-size:.75rem;color:${accentCol};letter-spacing:.1em;margin-bottom:6px;">NOMBRE DEL ENTRENADOR</div>
          <input id="cname" placeholder="Escribe tu nombre..." maxlength="12"
            style="width:100%;background:rgba(0,0,0,.4);border:2px solid rgba(255,255,255,.15);border-radius:8px;padding:13px 16px;font-size:1.05rem;font-weight:700;outline:none;font-family:inherit;color:#fff;letter-spacing:.02em;"
            value="${activeProf&&G.cstep===1?activeProf.name:''}"
            onfocus="this.style.borderColor='${accentCol}';this.style.boxShadow='0 0 16px ${accentGlow}'"
            onblur="this.style.borderColor='rgba(255,255,255,.15)';this.style.boxShadow='none'">
        </div>
        <!-- Avatar grid -->
        <div style="margin-bottom:20px;">
          <div style="font-family:'Roboto',sans-serif;font-weight:700;font-size:.75rem;color:${accentCol};letter-spacing:.1em;margin-bottom:10px;">ELIGE TU AVATAR</div>
          <div style="display:flex;gap:4px;margin-bottom:8px;overflow-x:auto;scrollbar-width:none;padding-bottom:2px;">
            ${[["👦 TRAINER",0],["🧙 EXPERTO",8],["⚡ ELEMENTO",16],["🦊 ANIMAL",24],["😎 ESTILO",32],["🚀 EXTRA",40]].map(([lbl,st])=>`<button onclick="G._avCat=${st};render()" style="border:none;cursor:pointer;white-space:nowrap;font-family:'Roboto',sans-serif;font-size:.58rem;font-weight:700;padding:4px 8px;border-radius:20px;background:${(G._avCat||0)===st?accentCol:'rgba(255,255,255,.1)'};color:${(G._avCat||0)===st?'#fff':'rgba(255,255,255,.45)'};">${lbl}</button>`).join("")}
          </div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;">
            ${(()=>{const cat=G._avCat||0;return A.slice(cat,cat+8).map((em,i)=>{const idx=cat+i;const sel=av===idx;return`<button onclick="sfxSel();G['av'+${isP2?2:1}]=${idx};render()" style="background:${sel?'rgba(59,130,246,.25)':'rgba(255,255,255,.06)'};border:2px solid ${sel?accentCol:'rgba(255,255,255,.1)'};border-radius:12px;font-size:min(1.8rem,6.5vw);padding:8px;cursor:pointer;aspect-ratio:1;display:flex;align-items:center;justify-content:center;${sel?'transform:scale(1.1)':''}">${em}</button>`;}).join('');})()}
          </div>
        </div>
        <!-- CTA button -->
        <button onclick="sfxMenu();cNext()" style="width:100%;border:none;cursor:pointer;background:${accentGrad};color:#fff;font-family:'Roboto',sans-serif;font-weight:700;font-size:min(1rem,4vw);letter-spacing:.06em;padding:16px;border-radius:8px;box-shadow:0 4px 24px ${accentGlow};transition:transform .1s,filter .1s;" onpointerdown="this.style.transform='scale(.95)'" onpointerup="this.style.transform='scale(1)'">
          ${btnLabel} ▶
        </button>
      </div>
    </div>
  </div>`;
},
select(){
  const activeProf=typeof getActiveProfile==="function"?getActiveProfile():null;
  const pl=G.sfor===1&&activeProf?{...G.p1,name:activeProf.name,trainerId:activeProf.trainerId,profileId:activeProf.id}:G.sfor===1?G.p1:G.p2;
  const isP2=G.sfor===2;
  const acc=isP2?"#A855F7":"#3B82F6";
  const accG=isP2?"rgba(168,85,247,.5)":"rgba(59,130,246,.55)";
  const trainerBadge=(player)=>{
    if(player&&player.trainerId&&typeof trainerAvatarHtml==="function"){
      return trainerAvatarHtml(player.trainerId,46);
    }
    return `<div style="width:46px;height:46px;border-radius:14px;background:linear-gradient(135deg,${acc},#1D4ED8);display:flex;align-items:center;justify-content:center;box-shadow:0 10px 20px rgba(0,0,0,.22);font-size:1.35rem;">${A[player&&typeof player.avatar==="number"?player.avatar:0]||"🧑"}</div>`;
  };

  // ── FILTER ──────────────────────────────────────────────
  const allTypes=["all","fire","water","grass","electric","psychic","normal","fighting","poison","ground","rock","flying","ghost","bug","ice","dragon","dark","steel"];
  const typeLabels={all:"TODOS",fire:"FUEGO",water:"AGUA",grass:"PLANTA",electric:"ELÉCT.",psychic:"PSÍQ.",normal:"NORMAL",fighting:"LUCHA",poison:"VENENO",ground:"TIERRA",rock:"ROCA",flying:"VOLAD.",ghost:"FANTASMA",bug:"BICHO",ice:"HIELO",dragon:"DRAGÓN",dark:"OSCURO",steel:"ACERO"};
  const filterBtns=allTypes.map(t=>{
    const active=G.fType===t;
    const bg=(TC[t]||{bg:"#374151"}).bg;
      return`<button data-ui-chip="1" data-selected="${active?'1':'0'}" onclick="G.fType='${t}';render()" style="flex-shrink:0;border:none;cursor:pointer;padding:5px 10px;border-radius:20px;font-size:.65rem;font-weight:800;background:${active?bg:"rgba(255,255,255,.08)"};color:${active?"#fff":"rgba(255,255,255,.5)"};letter-spacing:.04em;border:1px solid ${active?bg:"transparent"};white-space:nowrap;box-shadow:${active?'0 0 0 1px '+bg+'55, 0 0 16px '+bg+'33':'none'};">${typeLabels[t]}</button>`;
  }).join("");

  // ── FILTERED LIST ────────────────────────────────────────
  const q=(G.fSearch||"").toLowerCase();
  // ── GEN FILTER ──────────────────────────────────────────

  const filtered=PKS.filter(pk=>{
    const typeOk=G.fType==="all"||pk.types.includes(G.fType);
    const nameOk=!q||pk.name.toLowerCase().includes(q);
    const genOk=!G._selGen||(G._selGen===1&&pk.id<=151)||(G._selGen===2&&pk.id>=152&&pk.id<=251)||(G._selGen===3&&pk.id>=252&&pk.id<=386)||(G._selGen===4&&pk.id>=387&&pk.id<=493)||(G._selGen===5&&pk.id>=494);
    return typeOk&&nameOk&&genOk;
  });

  // ── TEAM SLOTS ───────────────────────────────────────────
  const slots=[0,1,2].map(i=>{
    const pk=G.sel[i];
    return`<div onclick="${pk?"sfxSel();dePk("+pk.id+")":""}" style="width:min(64px,14vw);height:min(64px,14vw);border-radius:16px;border:2px solid ${pk?acc:"rgba(255,255,255,.10)"};display:flex;flex-direction:column;align-items:center;justify-content:center;background:${pk?"linear-gradient(180deg,rgba(96,165,250,.16),rgba(255,255,255,.05))":"rgba(255,255,255,.03)"};cursor:${pk?"pointer":"default"};position:relative;backdrop-filter:blur(10px);${pk?"box-shadow:0 0 16px "+accG+", inset 0 1px 0 rgba(255,255,255,.12)":"inset 0 1px 0 rgba(255,255,255,.05)"}">
      ${pk?`<img src="${suStatic(pk.id)}" style="width:min(46px,10.5vw);height:min(46px,10.5vw);object-fit:contain;filter:drop-shadow(0 6px 10px rgba(0,0,0,.25));"><div style="position:absolute;top:-6px;right:-6px;background:#EF4444;color:#fff;border-radius:50%;width:18px;height:18px;font-size:11px;font-weight:900;display:flex;align-items:center;justify-content:center;box-shadow:0 0 10px rgba(239,68,68,.55);">✕</div>`:'<span style="color:rgba(255,255,255,.15);font-size:min(20px,5vw);font-weight:900;">+</span>'}
    </div>`;
  }).join("");

  // ── POKEMON GRID ─────────────────────────────────────────
  const grid=filtered.map(pk=>{
    const iS=!!G.sel.find(s=>s.id===pk.id);
    const iD=G.sel.length>=3&&!iS;
    const tc0=TC[pk.types[0]]||TC.normal;
    return`<div onclick="${iD?"":"G.modal="+pk.id+";render()"}" style="background:${iS?`linear-gradient(180deg,rgba(96,165,250,.18),rgba(255,255,255,.08))`:"linear-gradient(180deg,rgba(255,255,255,.06),rgba(255,255,255,.03))"};border-radius:18px;padding:10px 10px 9px;border:${iS?"2px":"1px"} solid ${iS?acc:"rgba(255,255,255,.08)"};cursor:${iD?"not-allowed":"pointer"};text-align:center;opacity:${iD?.3:1};box-shadow:${iS?"0 0 20px "+accG+", 0 0 36px rgba(59,130,246,.16), inset 0 1px 0 rgba(255,255,255,.12)":"0 10px 24px rgba(0,0,0,.14), inset 0 1px 0 rgba(255,255,255,.05)"};position:relative;transform:${iS?"translateY(-2px) scale(1.02)":"translateY(0) scale(1)"};transition:all .14s;overflow:hidden;">
      <div style="position:absolute;top:0;left:0;right:0;height:42%;background:radial-gradient(circle at 50% 15%,${tc0.bg}33 0%,transparent 72%);pointer-events:none;"></div>
      <div style="position:absolute;top:8px;left:10px;font-family:'Rajdhani',sans-serif;font-size:.72rem;font-weight:700;color:rgba(255,255,255,.28);letter-spacing:.06em;">#${String(pk.id).padStart(3,'0')}</div>
      ${iS?`<div style="position:absolute;top:8px;right:8px;background:linear-gradient(135deg,#60A5FA,#2563EB);border-radius:999px;min-width:24px;height:24px;padding:0 7px;font-size:12px;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:900;box-shadow:0 0 12px rgba(59,130,246,.7);">✓</div>`:""}
      <img src="${suStatic(pk.id)}" style="width:min(84px,20vw);height:min(84px,20vw);object-fit:contain;display:block;margin:12px auto 6px;filter:drop-shadow(0 10px 16px rgba(0,0,0,.24));">
      <div style="font-family:'Rajdhani',sans-serif;font-weight:700;font-size:min(.9rem,2.8vw);color:${iS?"#fff":"rgba(255,255,255,.82)"};margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;letter-spacing:.02em;">${pk.name}</div>
      <div style="margin-top:4px;display:flex;flex-wrap:wrap;justify-content:center;gap:4px;">${pk.types.map(t=>bdg(t)).join("")}</div>
    </div>`;
  }).join("");

  // ── MODAL TCG CARD ───────────────────────────────────────
  let modal="";
  if(G.modal){
    const pk=PKS.find(p=>p.id===G.modal);
    if(pk){
      const iS=!!G.sel.find(s=>s.id===pk.id);
      const canAdd=!iS&&G.sel.length<3;
      const tc0=TC[pk.types[0]]||TC.normal;
      const dexText=(DEX[String(pk.id)]||DEX[pk.id]||"Un Pokémon misterioso del que poco se sabe.");
      const typeIcon={fire:"🔥",water:"💧",grass:"🌿",electric:"⚡",psychic:"🔮",normal:"⭐",fighting:"🥊",poison:"☠️",ground:"🌍",flying:"🌪️",rock:"🪨",ice:"❄️",bug:"🐛",ghost:"👻",dragon:"🐉"}[pk.types[0]]||"✨";
      const weakMap={fire:"💧",water:"⚡",grass:"🔥",electric:"🌍",psychic:"👻",normal:"🥊",fighting:"🔮",poison:"🌍",ground:"💧",flying:"⚡",rock:"💧",ice:"🔥",bug:"🔥",ghost:"👻",dragon:"❄️"};
      const sb=(val,col,lbl)=>`<div style="margin-bottom:4px;"><div style="display:flex;justify-content:space-between;margin-bottom:1px;"><span style="font-family:'Roboto',sans-serif;font-size:.7rem;font-weight:700;color:rgba(255,255,255,.5);letter-spacing:.04em;">${lbl}</span><span style="font-family:'Rajdhani',sans-serif;font-size:.95rem;font-weight:700;color:rgba(255,255,255,.9);">${val}</span></div><div style="height:4px;background:rgba(255,255,255,.1);border-radius:2px;overflow:hidden;"><div style="width:${Math.min(100,val/160*100)}%;height:100%;background:${col};border-radius:2px;"></div></div></div>`;
      modal=`<div onclick="G.modal=null;render()" style="position:absolute;inset:0;background:rgba(0,0,0,.85);z-index:50;display:flex;align-items:center;justify-content:center;padding:10px;">
        <div onclick="event.stopPropagation()" style="width:min(300px,90vw);max-height:90vh;overflow-y:auto;border-radius:16px;box-shadow:0 20px 60px rgba(0,0,0,.8),0 0 0 3px ${tc0.bg},0 0 0 6px rgba(255,215,0,.6);animation:vsSlam .3s ease both;">
          <!-- Header -->
          <div style="background:linear-gradient(135deg,${tc0.bg},${tc0.grd});padding:10px 14px 8px;border-radius:16px 16px 0 0;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
              <div style="display:flex;align-items:center;gap:6px;">
                <span style="background:rgba(255,255,255,.25);color:#fff;font-family:'Roboto',sans-serif;font-size:.55rem;font-weight:800;padding:2px 6px;border-radius:3px;letter-spacing:.06em;">BÁSICO</span>
                <span style="font-family:'Rajdhani',sans-serif;font-size:min(1.4rem,6vw);color:#fff;font-weight:700;">${pk.name.toUpperCase()}</span>
              </div>
              <div style="display:flex;align-items:center;gap:2px;">
                <span style="font-family:'Roboto',sans-serif;font-size:.6rem;font-weight:700;color:rgba(255,255,255,.8);">PS</span>
                <span style="font-family:'Rajdhani',sans-serif;font-size:1.25rem;font-weight:700;color:#fff;">${pk.hp*2}</span>
                <span>${typeIcon}</span>
              </div>
            </div>
            <div style="display:flex;gap:3px;flex-wrap:wrap;">${pk.types.map(t=>bdg(t)).join("")}${pk.shiny?'<span style="background:linear-gradient(135deg,#FFD700,#FFA500);color:#000;font-size:.52rem;font-weight:800;padding:2px 5px;border-radius:3px;">✨SHINY</span>':''}</div>
          </div>
          <!-- Image -->
          <div style="background:linear-gradient(180deg,${tc0.bg}99,#1a1a2e);position:relative;height:min(170px,42vw);overflow:hidden;">
            <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,rgba(255,255,255,.5),transparent 65%);"></div>
            <img src="${suStatic(pk.id)}" style="width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 6px 12px rgba(0,0,0,.25))${pk.shiny?' drop-shadow(0 0 10px #FFD700)':''};">
            <div style="position:absolute;bottom:4px;right:8px;font-family:'Roboto',sans-serif;font-size:.5rem;color:rgba(255,255,255,.35);">N°${String(pk.id).padStart(3,'0')} · Altura y peso desconocidos</div>
          </div>
          <!-- Body -->
          <div style="background:#1a1a2e;padding:10px 12px;">
            <!-- Dex text -->
            <div style="background:rgba(255,255,255,.07);border-radius:7px;padding:8px 10px;margin-bottom:8px;border-left:3px solid ${tc0.bg};">
              <div style="font-family:'Roboto',sans-serif;font-size:.84rem;color:rgba(255,255,255,.85);line-height:1.55;font-style:italic;">"${dexText}"</div>
            </div>
            <!-- Stats -->
            <div style="background:rgba(255,255,255,.06);border-radius:7px;padding:8px 10px;margin-bottom:8px;border:1px solid rgba(255,255,255,.08);">
              ${sb(pk.hp,"#22C55E","HP")}
              ${sb(pk.atk,"#EF4444","ATAQUE")}
              ${sb(pk.def,"#3B82F6","DEFENSA")}
              ${sb(pk.spd,"#F59E0B","VELOCIDAD")}
            </div>
            <!-- Moves -->
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-bottom:8px;">
              ${(pk.moves||[]).filter(m=>m&&m.n&&m.p>0).slice(0,4).map(m=>`<div style="background:linear-gradient(135deg,${(TC[m.t]||TC.normal).bg},${(TC[m.t]||TC.normal).grd});border-radius:7px;padding:6px 7px;"><div style="font-family:'Roboto',sans-serif;font-weight:700;font-size:.76rem;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${m.n}</div><div style="font-size:.56rem;color:rgba(255,255,255,.7);margin-top:1px;">${bdg(m.t)} ${m.p} • PP${m.pp}</div></div>`).join("")}
            </div>
            <!-- Weakness row -->
            <div style="display:flex;gap:5px;margin-bottom:10px;">
              <div style="flex:1;background:rgba(255,255,255,.07);border-radius:6px;padding:5px;text-align:center;border:1px solid rgba(255,255,255,.08);"><div style="font-family:'Roboto',sans-serif;font-size:.52rem;font-weight:700;color:rgba(255,255,255,.55);margin-bottom:2px;">DEBILIDAD</div><div style="color:#fff;font-family:'Rajdhani',sans-serif;font-weight:700;font-size:1.1rem;text-shadow:0 1px 6px rgba(0,0,0,.35);">${weakMap[pk.types[0]]||"⭐"} ×2</div></div>
              <div style="flex:1;background:rgba(255,255,255,.07);border-radius:6px;padding:5px;text-align:center;border:1px solid rgba(255,255,255,.08);"><div style="font-family:'Roboto',sans-serif;font-size:.52rem;font-weight:700;color:rgba(255,255,255,.55);margin-bottom:2px;">RESISTENCIA</div><div style="color:#fff;font-family:'Rajdhani',sans-serif;font-weight:700;font-size:1.1rem;text-shadow:0 1px 6px rgba(0,0,0,.35);">-30</div></div>
              <div style="flex:1;background:rgba(255,255,255,.07);border-radius:6px;padding:5px;text-align:center;border:1px solid rgba(255,255,255,.08);"><div style="font-family:'Roboto',sans-serif;font-size:.52rem;font-weight:700;color:rgba(255,255,255,.55);margin-bottom:2px;">RETIRADA</div><div style="color:#fff;font-size:1rem;text-shadow:0 1px 6px rgba(0,0,0,.35);">${"⚪".repeat(Math.max(1,Math.min(4,Math.round(pk.hp/50))))}</div></div>
            </div>
            <!-- Buttons -->
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
              <button onclick="G.modal=null;render()" style="border:2px solid rgba(59,130,246,.4);cursor:pointer;background:rgba(15,23,42,.85);color:#60A5FA;font-family:'Roboto',sans-serif;font-size:.88rem;font-weight:700;padding:12px;border-radius:8px;letter-spacing:.04em;">✕ CERRAR</button>
              <button onclick="${canAdd||iS?'modalAct('+pk.id+')':''}" style="border:none;cursor:${canAdd||iS?'pointer':'not-allowed'};background:${iS?'linear-gradient(135deg,#EF4444,#991B1B)':canAdd?'linear-gradient(135deg,#3B82F6,#1D4ED8)':'rgba(255,255,255,.06)'};color:${canAdd||iS?'#fff':'rgba(255,255,255,.2)'};font-family:'Roboto',sans-serif;font-size:.88rem;font-weight:700;padding:12px;border-radius:8px;letter-spacing:.04em;box-shadow:${canAdd?'0 4px 14px rgba(59,130,246,.4)':'none'};">
                ${iS?"✕ QUITAR":canAdd?"+ AÑADIR":"EQUIPO LLENO"}
              </button>
            </div>
          </div>
          <!-- Footer -->
          <div style="background:#0d0d1e;padding:5px 14px;border-radius:0 0 16px 16px;text-align:center;border-top:1px solid rgba(255,255,255,.06);">
            <span style="font-family:'Roboto',sans-serif;font-size:.5rem;color:rgba(255,255,255,.25);">Illus. PokéBattle Studio · ${String(pk.id).padStart(3,'0')}/151 © PokéBattle</span>
          </div>
        </div>
      </div>`;
    }
  }
  const n=G.sel.length,ready=n===3;
  return`<div style="background:
    radial-gradient(circle at top right, rgba(59,130,246,.12), transparent 22%),
    radial-gradient(circle at top left, rgba(239,68,68,.10), transparent 18%),
    radial-gradient(ellipse at 50% 0%,${isP2?'#1a0a3e':'#0F172A'} 0%,#1E3A5F 80%);
    display:flex;flex-direction:column;position:absolute;inset:0;overflow:hidden;">
    <!-- Header -->
    <div style="padding:12px 12px 10px;flex-shrink:0;background:rgba(15,23,42,.86);backdrop-filter:blur(16px);border-bottom:1px solid rgba(59,130,246,.15);box-shadow:0 18px 36px rgba(0,0,0,.15);">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px;">
        <div style="display:flex;align-items:center;gap:10px;min-width:0;">
          ${trainerBadge(pl)}
          <div style="min-width:0;">
            <div style="font-family:'Rajdhani',sans-serif;font-weight:700;font-size:min(1.18rem,4.8vw);color:${acc};letter-spacing:.08em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${pl.name.toUpperCase()}</div>
            <div style="font-family:'Roboto',sans-serif;font-size:.68rem;color:rgba(255,255,255,.45);margin-top:2px;letter-spacing:.06em;">Elige tu equipo de combate</div>
          </div>
        </div>
        <div style="display:flex;gap:7px;flex-shrink:0;">${slots}</div>
      </div>
      <div style="display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;align-items:center;margin-bottom:8px;">
        <input placeholder="🔎 Buscar Pokémon..." value="${G.fSearch||""}" oninput="G.fSearch=this.value;render()" style="width:100%;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);border-radius:12px;padding:10px 14px;font-size:.9rem;color:#fff;outline:none;font-family:inherit;box-shadow:inset 0 1px 0 rgba(255,255,255,.04);">
        <div style="padding:8px 10px;border-radius:12px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);font-family:'Rajdhani',sans-serif;font-size:.95rem;font-weight:700;color:${acc};white-space:nowrap;">${G.sel.length}/3</div>
      </div>
      <!-- Type filters scrollable -->
      <div style="display:flex;gap:4px;overflow-x:auto;scrollbar-width:none;padding-bottom:3px;margin-bottom:5px;">${mkGenBtns()}</div>
      <div style="display:flex;gap:5px;overflow-x:auto;padding-bottom:2px;scrollbar-width:none;">${filterBtns}</div>
      ${(()=>{const fv=getFavs();return fv&&G.sel.length<3?`<button onclick="sfxSel();const fv=getFavs();if(fv){G.sel=fv.map(id=>PKS.find(p=>p.id===id)).filter(Boolean).map(pk=>({...pk,currentHp:pk.hp,ppLeft:pk.moves.map(m=>m.pp)}));render();}" style="margin-top:5px;width:100%;border:none;cursor:pointer;background:rgba(245,158,11,.12);border:1px solid rgba(245,158,11,.3);color:#F59E0B;font-family:'Roboto',sans-serif;font-size:.75rem;font-weight:700;padding:6px;border-radius:6px;letter-spacing:.04em;">⭐ CARGAR EQUIPO FAVORITO</button>`:'';})()}
    </div>
    <!-- Grid -->
    <div style="flex:1;overflow-y:auto;padding:10px 10px 6px;">
      ${filtered.length?`<div style="display:grid;grid-template-columns:repeat(${window.innerWidth<560?2:3},1fr);gap:10px;">${grid}</div>`:`<div style="text-align:center;padding:40px 20px;font-family:'Roboto',sans-serif;font-weight:700;font-size:1rem;color:rgba(96,165,250,.5);">SIN RESULTADOS</div>`}
    </div>
    <!-- Bottom bar -->
    <div style="display:grid;grid-template-columns:minmax(108px,.92fr) 1fr;gap:0;background:linear-gradient(180deg,rgba(5,10,24,.98),rgba(8,12,24,.98));border-top:1px solid rgba(96,165,250,.2);box-shadow:0 -14px 32px rgba(0,0,0,.35), inset 0 1px 0 rgba(255,255,255,.04);flex-shrink:0;">
      <button onclick="sfxMenu();go('create')" style="border:none;border-right:1px solid rgba(96,165,250,.16);font-family:'Rajdhani',sans-serif;font-size:min(1rem,4vw);font-weight:700;color:#93C5FD;background:linear-gradient(180deg,rgba(30,41,59,.95),rgba(15,23,42,.98));padding:14px 16px;cursor:pointer;letter-spacing:.05em;text-shadow:0 0 12px rgba(96,165,250,.22);">← ATRÁS</button>
      <button onclick="if(${ready}){sfxMenu();cSel();}" style="border:none;color:${ready?"#fff":"rgba(255,255,255,.22)"};font-family:'Rajdhani',sans-serif;font-size:min(1.18rem,4.5vw);font-weight:700;letter-spacing:.08em;padding:16px 14px;cursor:${ready?"pointer":"not-allowed"};background:${ready?"linear-gradient(135deg,#2563EB 0%,#22C55E 100%)":"linear-gradient(180deg,rgba(20,20,24,.96),rgba(10,10,12,.96))"};box-shadow:${ready?"inset 0 1px 0 rgba(255,255,255,.14), 0 0 24px rgba(37,99,235,.20)":"none"};text-shadow:${ready?"0 2px 12px rgba(0,0,0,.28)":"none"};">
        ${ready?"⚔ DESPLEGAR EQUIPO":"SELECCIONA "+(3-n)+" MÁS"}
      </button>
    </div>
    ${modal}
  </div>`;
},

pass(){
  const p=G.pp;
  return`<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:linear-gradient(160deg,#0F172A,#1E3A5F 80%);padding:0 28px;text-align:center;">
    <div id="pi">
      <div style="font-size:80px;margin-bottom:20px;animation:floatup 1.5s ease-in-out infinite;">📱</div>
      <h2 style="color:#fff;font-weight:900;font-size:1.8rem;margin:0 0 10px;">¡Pasa el dispositivo!</h2>
      <p style="color:#93C5FD;font-weight:700;font-size:1.05rem;margin:0 0 6px;">Turno de: ${A[p.avatar]} ${p.name}</p>
      <p style="color:#475569;font-size:.9rem;margin-bottom:32px;">No mires hasta que sea tu turno</p>
      <button class="btn" style="background:linear-gradient(135deg,#F59E0B,#D97706);max-width:300px;font-size:1.1rem;" onclick="sfxMenu();pRdy()">✋ ¡Listo, soy ${p.name}!</button>
    </div>
  </div>`;
},
fswitch(){
  const b=G.bat,who=G.fsfor,tm=who==="p1"?b.t1:b.t2,pl=who==="p1"?G.p1:G.p2,ai=who==="p1"?b.a1:b.a2;
  const pks=tm.map((pk,i)=>{const d=pk.currentHp<=0||i===ai;return`<button ${d?"disabled":""} onclick="sfxSel();fsTo(${i})" style="background:${d?"rgba(255,255,255,.06)":"#fff"};border-radius:18px;padding:14px 10px;border:none;cursor:${d?"not-allowed":"pointer"};opacity:${d?.25:1};min-width:100px;text-align:center;transition:transform .1s;" onpointerdown="if(!this.disabled)this.style.transform='scale(.92)'" onpointerup="this.style.transform='scale(1)'">
    <img src="${suStatic(pk.id)}" width="72" height="72" style="margin:0 auto;object-fit:contain;${pk.currentHp<=0?"filter:grayscale(1) opacity(.25);":""}">
    <div style="font-weight:800;font-size:.82rem;color:${d?"rgba(255,255,255,.3)":"#1E293B"};margin-top:4px;">${pk.name}</div>
    <div style="font-size:.72rem;color:${d?"rgba(255,255,255,.2)":"#64748B"};">${pk.currentHp}/${pk.hp}</div>
  </button>`;}).join("");
  return`<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:linear-gradient(160deg,#0F172A,#1E3A5F 80%);padding:0 20px;text-align:center;">
    <div style="font-size:56px;margin-bottom:10px;filter:drop-shadow(0 0 16px #3B82F6);">😔</div>
    <h2 style="color:#fff;font-weight:900;font-size:1.4rem;margin:0 0 6px;">${A[pl.avatar]} ${pl.name}</h2>
    <p style="color:#FCD34D;font-weight:700;margin-bottom:28px;font-size:.95rem;">¡Tu Pokémon se ha debilitado!<br>Elige el siguiente</p>
    <div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center;">${pks}</div>
  </div>`;
},
battle(){
  const b=G.bat,sc=G.scenario;
  const pk1=b.t1[b.a1],pk2=b.t2[b.a2];
  const ap=b.ct==="p1"?G.p1:G.p2,apk=b.ct==="p1"?pk1:pk2;
  const at=b.ct==="p1"?b.t1:b.t2,ai=b.ct==="p1"?b.a1:b.a2;
  const cd=(apk.moveCooldowns||[0,0,0,0]);
  const p1faint=pk1.currentHp<=0,p2faint=pk2.currentHp<=0;

  // ── SF-STYLE TOP BAR ──────────────────────────────────────
  // ── POKÉMON-STYLE HUD — stacked bars ─────────────────────
  const hp1pct=Math.max(0,pk1.currentHp/pk1.hp*100);
  const hp2pct=Math.max(0,pk2.currentHp/pk2.hp*100);
  const hpBarCol=(pct)=>pct>50?"#22C55E":pct>20?"#FACC15":"#EF4444";
  const hudRow=(barId,pct,pk,trName,isP2)=>{
    const col=hpBarCol(pct);
    const teamDots=(isP2?b.t2:b.t1).map((p,i)=>`<div style="width:8px;height:8px;border-radius:50%;background:${p.currentHp>0?(p.status&&STATUS[p.status]?STATUS[p.status].color:"#22C55E"):"#1a1a1a"};outline:${i===(isP2?b.a2:b.a1)?"2px solid "+(isP2?"#93C5FD":"#FCD34D"):"1px solid #333"};outline-offset:1px;"></div>`).join("");
    return`<div style="display:flex;align-items:center;gap:7px;padding:5px 8px;">
      <div style="width:40px;height:40px;flex-shrink:0;border:2px solid ${isP2?"#3B6CB7":"#7a5a10"};border-radius:3px;overflow:hidden;background:#050505;">
        <img src="${suStatic(pk.id)}" style="width:120%;height:120%;object-fit:cover;object-position:center 10%;transform:${isP2?"none":"scaleX(-1)"};filter:saturate(1.2) contrast(1.05);">
      </div>
      <div style="flex:1;min-width:0;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:3px;">
          <span style="font-family:'Rajdhani',sans-serif;font-weight:700;font-size:min(1rem,4.2vw);color:${isP2?"#93C5FD":"#FCD34D"};letter-spacing:.04em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:38%;">${trName.toUpperCase()}</span>
          <span style="font-family:'Roboto',sans-serif;font-size:min(.72rem,3vw);color:rgba(255,255,255,.5);text-transform:uppercase;letter-spacing:.03em;">${pk.shiny?"✨":""}${pk.name}</span>
          <span style="font-family:'Press Start 2P',monospace;font-size:min(.52rem,2.1vw);color:${col};text-shadow:0 0 6px ${col}44;">${pk.currentHp}/${pk.hp}</span>
        </div>
        <div style="position:relative;height:11px;background:rgba(0,0,0,.7);border:1px solid rgba(255,255,255,.1);border-radius:3px;overflow:hidden;">
          <div id="${barId}" style="position:absolute;${isP2?"right":"left"}:0;top:0;bottom:0;width:${pct.toFixed(1)}%;background:${col};transition:width .5s ease,background .4s ease;">
            <div style="position:absolute;top:0;left:0;right:0;height:4px;background:linear-gradient(180deg,rgba(255,255,255,.3),transparent);"></div>
          </div>
        </div>
        <div style="display:flex;gap:3px;margin-top:3px;${isP2?"justify-content:flex-end":""}">
          ${teamDots}${statusBadge(pk.status)}
        </div>
      </div>
    </div>`;
  };
  const sfTop=`<div id="sfbar" style="flex-shrink:0;background:#070710;border-bottom:1px solid rgba(255,255,255,.06);max-height:22vh;overflow:hidden;">
    ${hudRow("hpbar1",hp1pct,pk1,G.p1.name,false)}
    <div style="height:1px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.07),transparent);margin:0 8px;"></div>
    ${hudRow("hpbar2",hp2pct,pk2,G.p2.isCPU?"CPU":G.p2.name,true)}
  </div>`;

  // ── ARENA (Canvas-powered) ───────────────────────────────
  const scLabel=_scLabels[sc.name]||sc.name;
  // Init canvas scene after DOM renders
  if(typeof initCanvasScene==='function'){
    setTimeout(()=>initCanvasScene(sc.name),30);
  }
  const arena=`<div id="arena" style="position:relative;overflow:hidden;flex-shrink:0;height:44vh;">
    <canvas id="scene-canvas" style="position:absolute;inset:0;width:100%;height:100%;display:block;min-height:0;"></canvas>
    <!-- ground shadow overlay for depth -->
    <div style="position:absolute;bottom:0;left:0;right:0;height:${sc.groundH+5}%;background:linear-gradient(0deg,rgba(0,0,0,.35) 0%,transparent 100%);pointer-events:none;z-index:1;"></div>
    <div style="position:absolute;top:8px;left:50%;transform:translateX(-50%);background:rgba(0,0,0,.6);color:rgba(255,255,255,.7);font-family:'Roboto',sans-serif;font-size:.62rem;font-weight:700;padding:3px 12px;border-radius:4px;z-index:5;letter-spacing:.08em;text-transform:uppercase;">${scLabel}</div>
    <!-- shadows -->
    <div id="sh1" style="position:absolute;z-index:2;pointer-events:none;"></div>
    <div id="sh2" style="position:absolute;z-index:2;pointer-events:none;"></div>
    <!-- P1 sprite — left side, mirrored to face right -->
    <div id="sp1wrap" style="position:absolute;z-index:3;left:0;bottom:0;">
      <img id="sp1" src="${suStatic(pk1.id)}"
        style="display:block;transform:scaleX(-1);${p1faint?"filter:grayscale(1) opacity(.25);":""}"
        onload="onSpriteLoad(this,'sp1wrap','sh1',true,${sc.groundH})">
    </div>
    <!-- P2 sprite — right side -->
    <div id="sp2wrap" style="position:absolute;z-index:3;right:0;bottom:0;">
      <img id="sp2" src="${suStatic(pk2.id)}"
        style="display:block;${p2faint?"filter:grayscale(1) opacity(.25);":""}"
        onload="onSpriteLoad(this,'sp2wrap','sh2',false,${sc.groundH})">
    </div>
    <div id="sfx-center" style="position:absolute;z-index:15;pointer-events:none;"></div>
    <div id="amsg" style="position:absolute;z-index:20;pointer-events:none;display:none;"></div>
  </div>`;

  // ── ACTIONS ───────────────────────────────────────────────
  let ac="";
  const bottomBtn=(icon,label,sub,bg,border,fg,onclick,disabled=false,extra='')=>`<button class="btn" ${disabled?'disabled':''} onclick="${disabled?'':onclick}" style="background:${bg};border-radius:0;border-right:${border};font-family:'Roboto',sans-serif;padding:10px 6px;min-height:68px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;color:${fg};box-shadow:inset 0 1px 0 rgba(255,255,255,.05);${extra}">
      <span style="font-size:1rem;line-height:1;">${icon}</span>
      <span style="font-size:.78rem;font-weight:800;letter-spacing:.04em;">${label}</span>
      <span style="font-size:.6rem;font-weight:700;opacity:.7;line-height:1;">${sub}</span>
    </button>`;
  const actionBg=!b.locked&&b.ph==='attack'
    ?'linear-gradient(180deg,#2563EB 0%,#1D4ED8 100%)'
    :'linear-gradient(180deg,rgba(15,23,42,.95) 0%,rgba(10,18,36,.95) 100%)';
  const switchBg=!b.locked&&b.ph==='switch'
    ?'linear-gradient(180deg,#0EA5E9 0%,#0369A1 100%)'
    :'linear-gradient(180deg,rgba(15,23,42,.95) 0%,rgba(10,18,36,.95) 100%)';
  const potionReady=b.potions1&&!b.locked;
  const potionBg=potionReady
    ?'linear-gradient(180deg,#059669 0%,#047857 100%)'
    :'linear-gradient(180deg,rgba(15,23,42,.95) 0%,rgba(10,18,36,.95) 100%)';
  const mutedBg='linear-gradient(180deg,rgba(15,23,42,.95) 0%,rgba(10,18,36,.95) 100%)';
  const bottomBar=`<div style="display:grid;grid-template-columns:1.15fr 1.15fr 1fr 1fr 1fr;gap:0;background:rgba(5,10,24,.98);border-top:2px solid rgba(59,130,246,.18);flex-shrink:0;box-shadow:0 -10px 30px rgba(0,0,0,.35);">
    ${bottomBtn('⚔','ATACAR',!b.locked&&b.ph==='attack'?'Movimientos':'Elegir ataque',actionBg,'1px solid rgba(59,130,246,.22)','#fff',"sfxMenu();bPh('attack')",b.locked,!b.locked&&b.ph==='attack'?'text-shadow:0 0 12px rgba(96,165,250,.65);':'')}
    ${bottomBtn('↕','CAMBIAR',!b.locked&&b.ph==='switch'?'Tu equipo':'Otro Pokémon',switchBg,'1px solid rgba(59,130,246,.22)','#fff',"sfxMenu();bPh('switch')",b.locked,!b.locked&&b.ph==='switch'?'text-shadow:0 0 12px rgba(34,211,238,.55);':'')}
    ${bottomBtn('💊','POCIÓN',potionReady?`${b.potions1} disponible${b.potions1===1?'':'s'}`:'Sin usos',potionBg,'1px solid rgba(59,130,246,.16)',potionReady?'#D1FAE5':'rgba(255,255,255,.28)','usePotion()',!potionReady,potionReady?'box-shadow:inset 0 1px 0 rgba(255,255,255,.08), 0 0 18px rgba(16,185,129,.18);':'')}
    ${bottomBtn('💾','GUARDAR','Partida',mutedBg,'1px solid rgba(59,130,246,.16)','rgba(255,255,255,.72)','dSave()',false)}
    <button id="exit-confirm" data-step="0" class="btn" onclick="exitBattle()" style="background:${mutedBg};border-radius:0;border-right:none;font-family:'Roboto',sans-serif;padding:10px 6px;min-height:68px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;color:rgba(255,255,255,.62);box-shadow:inset 0 1px 0 rgba(255,255,255,.05);">
      <span style="font-size:1rem;line-height:1;">🚪</span>
      <span style="font-size:.78rem;font-weight:800;letter-spacing:.04em;">SALIR</span>
      <span style="font-size:.6rem;font-weight:700;opacity:.7;line-height:1;">Atrás</span>
    </button>
    </div>`;
  const turnBanner=G.mode==="cpu"?`<div style="text-align:center;padding:5px;background:linear-gradient(90deg,transparent,rgba(59,130,246,.1),transparent);border-bottom:1px solid rgba(59,130,246,.15);"><span style="font-family:'Roboto',sans-serif;font-size:.7rem;font-weight:700;color:#60A5FA;letter-spacing:.1em;">⚔ TU TURNO — ${G.p1.name.toUpperCase()}</span></div>`:"";
  if(!b.locked){
    if(b.ph==="attack"){
      const turnBanner=G.mode==="cpu"&&!b.locked?`<div style="text-align:center;padding:5px;background:linear-gradient(90deg,transparent,rgba(59,130,246,.1),transparent);border-bottom:1px solid rgba(59,130,246,.15);"><span style="font-family:'Roboto',sans-serif;font-size:.7rem;font-weight:700;color:#60A5FA;letter-spacing:.1em;">⚔ TU TURNO — ${G.p1.name.toUpperCase()}</span></div>`:"";
      ac="";
      const defPk=b.ct==="p1"?pk2:pk1;
      const effLabels={2:"▲ SÚPER EFECTIVO",0.5:"▼ POCO EFECTIVO",0:"✗ SIN EFECTO"};
      const effColors={2:"#FCD34D",0.5:"#93C5FD",0:"#6B7280"};
      const effBgs={2:"rgba(252,211,77,.15)",0.5:"rgba(147,197,253,.12)",0:"rgba(107,114,128,.12)"};
      const moveDescs={
        "Descanso":"Recupera todo el HP y cura estados",
        "Afilar":"Sube el ataque del usuario",
        "Refugio":"Sube la defensa del usuario",
        "Amnesia":"Sube mucho el ataque especial",
        "Barrera":"Sube mucho la defensa",
        "Canto":"Hace dormir al rival",
      };
      const ms=(apk.moves||[]).map((m,i)=>{
        if(!m||!m.n)return"";
        const ppLeft=(apk.ppLeft||[])[i]??m.pp;
        const ppPct=Math.max(0,ppLeft/m.pp);
        const ppCol=ppPct>.5?"#22C55E":ppPct>.25?"#F59E0B":"#EF4444";
        const tc=TC[m.t]||TC.normal;
        const isStatus=m.p===0;
        const isCd=cd[i]>0;
        const eff=isStatus?1:te(m.t,(defPk||{types:[]}).types||[]);
        // Effectiveness badge
        const effKey=eff>=2?2:eff===0?0:eff<=.5?0.5:1;
        const effBadge=effKey!==1?`<div style="display:inline-flex;align-items:center;gap:3px;background:${effBgs[effKey]};border:1px solid ${effColors[effKey]}44;border-radius:4px;padding:2px 6px;margin-top:4px;"><span style="font-size:.6rem;font-weight:800;color:${effColors[effKey]};letter-spacing:.04em;">${effLabels[effKey]}</span></div>`:"";
        // Power bar (only for attacking moves)
        const pwrBar=!isStatus?`<div style="margin-top:5px;"><div style="height:3px;background:rgba(255,255,255,.15);border-radius:2px;overflow:hidden;"><div style="width:${Math.min(100,m.p/150*100)}%;height:100%;background:rgba(255,255,255,.7);border-radius:2px;"></div></div></div>`:"";
        // PP dots
        const ppMax=Math.min(m.pp,5);
        const ppFilled=Math.ceil(ppLeft/m.pp*ppMax);
        const ppDots=Array.from({length:ppMax},(_,di)=>{
          return '<div style="width:7px;height:7px;border-radius:50%;background:'+(di<ppFilled?ppCol:'rgba(255,255,255,.15)')+'"></div>';
        }).join("");
        // Status description
        const statusDesc=moveDescs[m.n]?`<div style="font-size:.6rem;color:rgba(255,255,255,.6);margin-top:3px;font-style:italic;">${moveDescs[m.n]}</div>`:"";
        // Glow border for super effective
        const border=eff>=2?"box-shadow:0 0 0 2px #FCD34D,0 0 16px rgba(252,211,77,.3);":isCd?"":"";
        return`<button onclick="${isCd?"":"sfxAtk();doAtk("+i+")"}"
          style="border:none;cursor:${isCd?"not-allowed":"pointer"};border-radius:10px;overflow:hidden;text-align:left;padding:0;${isCd?"opacity:.4;filter:saturate(.2);":""}${border};transition:transform .1s,box-shadow .1s;flex-shrink:0;width:calc(50vw - 20px);min-width:140px;max-width:200px;scroll-snap-align:start;"
          ${isCd?"disabled":""}
          onpointerdown="if(!this.disabled){this.style.transform='scale(.94)';this.style.filter='brightness(.85)';}"
          onpointerup="this.style.transform='scale(1)';this.style.filter='';">
          <!-- Top: type color band -->
          <div style="background:linear-gradient(135deg,${tc.bg},${tc.grd});padding:8px 12px 6px;">
            <div style="display:flex;align-items:center;justify-content:space-between;">
              <div style="display:flex;align-items:center;gap:6px;">
                ${bdg(m.t)}
                <span style="font-family:'Rajdhani',sans-serif;font-size:min(1rem,3.5vw);font-weight:700;color:#fff;letter-spacing:.04em;">${m.n.toUpperCase()}</span>
              </div>
              ${!isStatus?`<div style="display:flex;align-items:baseline;gap:2px;"><span style="font-family:'Press Start 2P',monospace;font-size:.75rem;color:#fff;line-height:1;">${m.p}</span><span style="font-size:.55rem;color:rgba(255,255,255,.6);font-family:'Roboto',sans-serif;">POD</span></div>`:`<span style="font-size:.7rem;background:rgba(255,255,255,.2);color:#fff;padding:2px 6px;border-radius:4px;font-family:'Roboto',sans-serif;font-weight:700;">ESTADO</span>`}
            </div>
            ${pwrBar}
          </div>
          <!-- Bottom: details -->
          <div style="background:rgba(5,10,25,.88);padding:6px 12px 8px;">
            ${effBadge}
            ${statusDesc}
            <div style="display:flex;align-items:center;justify-content:space-between;margin-top:5px;">
              <div style="display:flex;gap:2px;align-items:center;">
                ${ppDots}
                <span style="font-family:'Roboto',sans-serif;font-size:.6rem;color:${ppCol};font-weight:700;margin-left:4px;">PP ${ppLeft}/${m.pp}</span>
              </div>
              ${isCd?`<span style="font-size:.6rem;color:#F59E0B;font-weight:700;">⏳ ${cd[i]} turnos</span>`:""}
            </div>
          </div>
        </button>`;
      }).filter(Boolean).join("");

      // Header showing who's attacking vs who's defending
      const atkHeader=`<div style="display:flex;align-items:center;justify-content:space-between;padding:5px 10px 3px;background:rgba(5,10,25,.8);border-bottom:1px solid rgba(59,130,246,.15);">
        <div style="display:flex;align-items:center;gap:5px;">
          <img src="${suStatic(apk.id)}" width="24" height="24" style="object-fit:contain;filter:drop-shadow(0 0 5px ${(TC[apk.types[0]]||TC.normal).bg});">
          <span style="font-family:'Rajdhani',sans-serif;font-size:min(.9rem,3.5vw);font-weight:700;color:#fff;">${apk.name.toUpperCase()}</span>
          <span style="font-size:.6rem;color:rgba(255,255,255,.3);font-family:'Roboto',sans-serif;">— elige ataque</span>
        </div>
        <div style="display:flex;align-items:center;gap:4px;opacity:.55;">
          <span style="font-size:.55rem;color:rgba(255,255,255,.4);">VS</span>
          <img src="${suStatic(defPk.id)}" width="20" height="20" style="object-fit:contain;filter:grayscale(.4);">
          <span style="font-family:'Roboto',sans-serif;font-size:min(.6rem,2.5vw);color:rgba(255,255,255,.4);">${defPk.name}</span>
        </div>
      </div>`;

      ac=`<div style="background:rgba(5,10,25,.96);border-top:1px solid rgba(59,130,246,.2);flex-shrink:0;overflow:hidden;">
        ${atkHeader}
        <!-- Horizontal scroll carousel: 2 moves visible, snap scroll -->
        <div style="display:flex;gap:8px;overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;padding:8px 12px 10px;scrollbar-width:none;">
          ${ms}
        </div>
        <!-- Scroll hint dots -->
        <div style="display:flex;justify-content:center;gap:5px;padding-bottom:6px;">
          ${(apk.moves||[]).filter(m=>m&&m.n).map((_,i)=>`<div style="width:${i<2?'18px':'6px'};height:5px;border-radius:3px;background:${i<2?'rgba(59,130,246,.7)':'rgba(255,255,255,.2)'};transition:all .2s;"></div>`).join('')}
        </div>
      </div>`;
    } else if(b.ph==="switch"){
      const pks=at.map((pk,i)=>{
        const d=pk.currentHp<=0||i===ai;
        return`<button ${d?"disabled":""} onclick="sfxSel();doSw(${i})" style="flex:1;background:${d?"#111":"#1a1a1a"};border:1px solid ${d?"#222":"#444"};border-radius:8px;padding:10px 6px;cursor:${d?"not-allowed":"pointer"};opacity:${d?.25:1};text-align:center;" onpointerdown="if(!this.disabled)this.style.transform='scale(.92)'" onpointerup="this.style.transform='scale(1)'">
          <img src="${suStatic(pk.id)}" width="50" height="50" style="margin:0 auto;object-fit:contain;display:block;${pk.currentHp<=0?"filter:grayscale(1) opacity(.2);":""};">
          <div style="font-weight:800;font-size:.68rem;color:${d?"#444":"#ccc"};margin-top:2px;">${pk.name}</div>
          <div style="font-size:.6rem;color:${d?"#333":"#666"};">${pk.currentHp}/${pk.hp}</div>
        </button>`;
      }).join("");
      ac=`<div style="background:#0a0a0a;border-top:2px solid #222;padding:8px 10px;overflow-y:auto;flex:1;min-height:0;">
        <div style="font-family:'Roboto',sans-serif;font-size:.7rem;color:rgba(255,255,255,.4);margin-bottom:6px;letter-spacing:.06em;">↕ ELIGE POKÉMON</div>
        <div style="display:flex;gap:6px;">${pks}</div>
      </div>`;
    }
  } else {
    ac="";
  }

  const blogPanel=`<div id="blog" style="background:rgba(5,10,25,.92);border-top:1px solid rgba(59,130,246,.15);padding:4px 8px;display:flex;flex-direction:column;gap:2px;min-height:28px;max-height:90px;overflow:hidden;flex-shrink:0;"></div>`;
  const tb=G.mode==="pvp"&&!b.locked?`<div style="text-align:center;padding:4px;background:#0a0a0a;"><span style="background:#F59E0B;color:#000;font-family:'Roboto',sans-serif;font-size:.85rem;font-weight:700;padding:3px 16px;border-radius:3px;letter-spacing:.06em;">TURNO: ${G[b.ct==="p1"?"p1":"p2"].name.toUpperCase()}</span></div>`:"";

  // Show enter quotes ONCE per battle (not on every render)
  setTimeout(()=>{
    startMusic();
    if(G.tutorial&&!G._tutLaunched){G._tutLaunched=true;setTimeout(startTutorial,1500);}
  if(!G._enterShown){
      G._enterShown=true;
      if(Math.random()<0.5){
        const eq1=qGet(pk1.id,"enter");
        const eq2=qGet(pk2.id,"enter");
        if(eq1){setTimeout(()=>amsgPoke(true,`<span style="color:#FCD34D;font-weight:900;font-size:1rem;font-style:italic;">"${eq1}"</span>`,2200),600);}
        if(eq2){setTimeout(()=>amsgPoke(false,`<span style="color:#93C5FD;font-weight:900;font-size:1rem;font-style:italic;">"${eq2}"</span>`,2200),eq1?3000:600);}
      }
    }
  },100);
  setTimeout(()=>{
    if(G.mode==="cpu"&&!G._battleCommentInit){
      G._battleCommentInit=true;
      if(typeof setRivalComment==="function")setRivalComment(pickBattleLine(RIVAL_BATTLE_LINES.intro),"neutral");
    }
    if(typeof updateBattleComment==="function")updateBattleComment();
    if(typeof updateBattleLog==="function")updateBattleLog();
  },60);
  const combatConsole=`<div style="background:linear-gradient(180deg,rgba(3,7,18,.98),rgba(6,10,22,.98));border-top:1px solid rgba(59,130,246,.18);padding:8px 10px 10px;display:flex;flex-direction:column;gap:8px;flex-shrink:0;min-height:128px;max-height:152px;">
    <div id="battle-comment"></div>
    <div id="blog" style="display:flex;flex-direction:column;gap:4px;overflow-y:auto;min-height:56px;max-height:76px;padding-right:2px;"></div>
  </div>`;
  const contentZone=ac||combatConsole;
  return`<div style="background:#000;display:flex;flex-direction:column;position:absolute;inset:0;overflow:hidden;">${sfTop}${arena}${tb}${turnBanner||""}${contentZone}${bottomBar}</div>`;
},

victory(){
  const{winner,loser,stats,isP1Win}=G.vd;
  const isWin=isP1Win!==false;
  const rivalMsg = G.mode==="cpu"&&typeof getRivalQuote==="function"
    ? getRivalQuote(isWin?'losing':'winning') : null;
  const rec=getRec();
  const instantMedals=getInstantBattleMedals(G.vd);

  // MVP: pokemon that dealt most (approx by type usage)
  const topType=stats.dmgTypes?Object.entries(stats.dmgTypes).sort((a,b)=>b[1]-a[1])[0]:null;
  const mvpPk=G.p1&&G.p1.team?G.p1.team.reduce((b,p)=>p.currentHp>b.currentHp?p:b,G.p1.team[0]):null;

  // Confetti (win) or rain (lose)
  let fx="";
  if(isWin){
    for(let i=0;i<60;i++){
      const x=Math.random()*100,dl=Math.random()*2.5;
      const col=["#F59E0B","#22C55E","#3B82F6","#A855F7","#fff"][i%5];
      const s=6+Math.random()*10;
      fx+=`<div style="position:absolute;left:${x}%;top:-10px;width:${s}px;height:${s*.5}px;background:${col};border-radius:2px;animation:conffall ${2+dl}s linear ${dl}s infinite;"></div>`;
    }
  } else {
    for(let i=0;i<40;i++){
      const x=Math.random()*100,dl=Math.random()*3;
      fx+=`<div style="position:absolute;left:${x}%;top:-10px;width:2px;height:${12+Math.random()*16}px;background:rgba(150,180,255,.35);border-radius:1px;animation:conffall ${1.5+Math.random()*2}s linear ${dl}s infinite;"></div>`;
    }
  }

  const bg=isWin
    ?'radial-gradient(ellipse at center,#0a2010 0%,#0F172A 60%,#1E3A5F 100%)'
    :'radial-gradient(ellipse at center,#0a0a1a 0%,#050510 60%,#0a0a20 100%)';

  const medalCards=`
    <div style="margin-bottom:18px;">
      <div style="font-family:'Roboto',sans-serif;font-size:.66rem;color:rgba(255,255,255,.35);font-weight:700;letter-spacing:.16em;margin-bottom:8px;">MEDALLAS DEL COMBATE</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        ${instantMedals.map(m=>`<div style="background:linear-gradient(160deg,${m.color}22,rgba(15,23,42,.88));border:1px solid ${m.color}55;border-radius:12px;padding:10px 10px 9px;box-shadow:0 12px 24px rgba(0,0,0,.18);text-align:left;">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:5px;">
            <span style="font-size:1.15rem;filter:drop-shadow(0 0 8px ${m.color});">${m.icon}</span>
            <span style="font-family:'Rajdhani',sans-serif;font-size:.98rem;font-weight:700;color:#fff;line-height:1;">${m.name}</span>
          </div>
          <div style="font-family:'Roboto',sans-serif;font-size:.68rem;color:rgba(255,255,255,.65);line-height:1.35;">${m.desc}</div>
        </div>`).join("")}
      </div>
    </div>`;

  const statsCards=`
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:16px;">
      <div style="background:rgba(59,130,246,.1);border:1px solid rgba(59,130,246,.2);border-radius:8px;padding:10px 6px;text-align:center;">
        <div style="font-family:'Rajdhani',sans-serif;font-weight:700;font-size:1.6rem;color:#F59E0B;">${stats.moves}</div>
        <div style="font-family:'Roboto',sans-serif;font-size:.6rem;color:#888;font-weight:700;letter-spacing:.04em;">TURNOS</div>
      </div>
      <div style="background:rgba(59,130,246,.1);border:1px solid rgba(59,130,246,.2);border-radius:8px;padding:10px 6px;text-align:center;">
        <div style="font-family:'Rajdhani',sans-serif;font-weight:700;font-size:1.6rem;color:#EF4444;">${stats.defeated||0}</div>
        <div style="font-family:'Roboto',sans-serif;font-size:.6rem;color:#888;font-weight:700;letter-spacing:.04em;">DERROTADOS</div>
      </div>
      <div style="background:rgba(59,130,246,.1);border:1px solid rgba(59,130,246,.2);border-radius:8px;padding:10px 6px;text-align:center;">
        <div style="font-family:'Rajdhani',sans-serif;font-weight:700;font-size:1.6rem;color:#22C55E;">${stats.dmgDone||0}</div>
        <div style="font-family:'Roboto',sans-serif;font-size:.6rem;color:#888;font-weight:700;letter-spacing:.04em;">DAÑO TOTAL</div>
      </div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:20px;">
      ${topType?`<div style="background:rgba(59,130,246,.08);border:1px solid rgba(59,130,246,.15);border-radius:8px;padding:8px 10px;text-align:center;"><div style="font-size:.75rem;color:#60A5FA;font-weight:700;margin-bottom:2px;">TIPO FAVORITO</div><div>${bdg(topType[0])}</div></div>`:''}
      ${mvpPk?`<div style="background:rgba(59,130,246,.08);border:1px solid rgba(59,130,246,.15);border-radius:8px;padding:8px 10px;text-align:center;"><div style="font-size:.75rem;color:#60A5FA;font-weight:700;margin-bottom:2px;">SOBREVIVIENTE</div><div style="font-family:'Roboto',sans-serif;font-size:.8rem;font-weight:700;color:#fff;">${mvpPk.name}</div></div>`:''}
    </div>
    ${medalCards}
    <div style="text-align:center;margin-bottom:14px;font-family:'Roboto',sans-serif;font-size:.72rem;color:rgba(255,255,255,.35);">
      🏆 ${rec.wins}V · 💀 ${rec.losses}D · ⚡ Racha: ${rec.streak} · 🔥 Mejor: ${rec.bestStreak}
    </div>`;

  return`<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:${bg};overflow:hidden;">
    ${fx}
    <div style="position:relative;z-index:1;text-align:center;padding:16px;width:min(340px,95vw);overflow-y:auto;max-height:100%;">
      <div style="font-family:'Press Start 2P',monospace;font-size:min(2rem,7vw);color:${isWin?'#F59E0B':'#6B7280'};text-shadow:0 0 40px ${isWin?'rgba(245,158,11,.8)':'rgba(100,100,150,.5)'},0 4px 0 ${isWin?'#7c3e00':'#333'};letter-spacing:.08em;line-height:1.2;animation:vsSlam .6s cubic-bezier(.175,.885,.32,1.275) both;">${isWin?'K.O.!':'DERROTA'}</div>
      <div style="font-family:'Rajdhani',sans-serif;font-size:min(1.6rem,5.5vw);color:${isWin?'#fff':'#94A3B8'};font-weight:700;letter-spacing:.1em;margin:8px 0 12px;">${A[winner.avatar]} ${winner.name.toUpperCase()} ${isWin?'WINS!':'GANA'}</div>
      ${rivalMsg?`<div style="background:rgba(0,0,0,.4);border:1px solid rgba(255,255,255,.12);border-radius:10px;padding:10px 16px;margin:0 20px 16px;max-width:280px;margin-left:auto;margin-right:auto;"><div style="font-family:'Roboto',sans-serif;font-size:.62rem;color:rgba(255,255,255,.4);margin-bottom:3px;">😤 RIVAL:</div><div style="font-family:'Roboto',sans-serif;font-size:.8rem;color:#fff;font-style:italic;line-height:1.4;">"${rivalMsg}"</div></div>`:""}
      ${statsCards}
      <div style="display:flex;flex-direction:column;gap:8px;width:100%;">
        <button class="btn" style="background:linear-gradient(135deg,#3B82F6,#1D4ED8);font-family:'Roboto',sans-serif;font-weight:700;font-size:.95rem;letter-spacing:.04em;border-radius:6px;" onclick="sfxMenu();doRm()">⟳ REVANCHA</button>
        <button class="btn" style="background:linear-gradient(135deg,#F59E0B,#7c3e00);font-family:'Roboto',sans-serif;font-weight:700;font-size:.95rem;letter-spacing:.04em;border-radius:6px;" onclick="sfxMenu();go('mode')">◉ NUEVA PARTIDA</button>
        <button class="btn" style="background:rgba(15,23,42,.9);border:1px solid rgba(59,130,246,.2);font-family:'Roboto',sans-serif;font-weight:700;font-size:.9rem;letter-spacing:.04em;border-radius:6px;color:rgba(255,255,255,.4);" onclick="sfxMenu();go('title')">← INICIO</button>
      </div>
    </div>
  </div>`;
},

saves(){
  const svs=gs(),m=G.smode;
  const list=svs.length===0?`<div style="text-align:center;color:rgba(255,255,255,.4);margin-top:60px;"><div style="font-size:60px;margin-bottom:12px;">📭</div><div style="font-weight:700;">No hay partidas guardadas</div></div>`
    :svs.map(s=>`<div style="background:rgba(255,255,255,.95);border-radius:18px;padding:14px 16px;margin-bottom:12px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <div><div style="font-weight:800;color:#1E293B;">${s.p1n} vs ${s.p2n}</div><div style="font-size:.75rem;color:#94A3B8;">${new Date(s.ts).toLocaleString("es-ES")}</div></div>
        <div style="display:flex;gap:3px;">${(s.ids||[]).slice(0,6).map(id=>`<img src="${su(id)}" width="28" height="28" style="object-fit:contain;">`).join("")}</div>
      </div>
      ${m==="load"?`<button class="btn" onclick="sfxMenu();lSave(${s.id})" style="background:linear-gradient(135deg,#22C55E,#15803D);padding:10px;font-size:.9rem;">▶ Cargar</button>`:`<button class="btn" onclick="dSaveItem(${s.id},this)" style="background:linear-gradient(135deg,#EF4444,#B91C1C);padding:10px;font-size:.9rem;" data-c="0">🗑️ Borrar</button>`}
    </div>`).join("");
  return`<div style="position:absolute;inset:0;display:flex;flex-direction:column;background:linear-gradient(160deg,#0F172A,#1E3A5F 80%);">
    <div style="display:flex;align-items:center;gap:12px;padding:20px 18px 14px;flex-shrink:0;background:rgba(15,23,42,.7);">
      <button onclick="sfxMenu();go('title')" style="background:rgba(59,130,246,.15);border:1px solid rgba(59,130,246,.3);color:#60A5FA;font-family:'Roboto',sans-serif;font-size:.85rem;cursor:pointer;font-weight:700;padding:8px 14px;border-radius:6px;letter-spacing:.04em;">← ATRÁS</button>
      <h2 style="color:#fff;font-weight:900;font-size:1.3rem;margin:0;">${m==="load"?"💾 Cargar":"🗑️ Borrar"} Partidas</h2>
    </div>
    <div style="flex:1;overflow-y:auto;padding:12px 14px 16px;">${list}</div>
  </div>`;
},
scenepick(){
  // Build scene info dynamically from SCENARIOS array
  const SC_STYLES = {
    campo:   {emoji:"🌿",tagline:"HIERBA Y NATURALEZA",desc:"Batalla bajo el sol entre árboles",accent:"#22C55E",glow:"rgba(34,197,94,.6)",bg:"linear-gradient(135deg,#052e16,#14532d,#166534)",icon:"🌳"},
    galaxia: {emoji:"🌌",tagline:"ESPACIO PROFUNDO",desc:"Las estrellas serán testigos",accent:"#A855F7",glow:"rgba(168,85,247,.6)",bg:"linear-gradient(135deg,#0d0020,#1E0A3C,#4C1D95)",icon:"⭐"},
    estadio: {emoji:"⚡",tagline:"ARENA OFICIAL",desc:"Focos encendidos, gradas rugiendo",accent:"#3B82F6",glow:"rgba(59,130,246,.6)",bg:"linear-gradient(135deg,#0c1a2e,#1E3A5F,#1D4ED8)",icon:"🏟️"},
    futbol:  {emoji:"⚽",tagline:"ESTADIO LLENO",desc:"Fans enloquecidos, césped mojado",accent:"#F59E0B",glow:"rgba(245,158,11,.6)",bg:"linear-gradient(135deg,#052e16,#14532D,#166534)",icon:"🏆"},
    cueva:   {emoji:"🦇",tagline:"LAS PROFUNDIDADES",desc:"Piedra, lava y cristales brillantes",accent:"#F59E0B",glow:"rgba(245,158,11,.5)",bg:"linear-gradient(135deg,#1a0f00,#2d1f05,#3d2a08)",icon:"🔥"},
    playa:   {emoji:"🏖",tagline:"ATARDECER TROPICAL",desc:"Olas, palmeras y sol poniente",accent:"#60A5FA",glow:"rgba(96,165,250,.6)",bg:"linear-gradient(135deg,#0a2a4a,#1a4a7a,#2a6aaa)",icon:"🌊"},
    noche:   {emoji:"🌙",tagline:"BAJO LA LUNA LLENA",desc:"Estrellas, luna y luciérnagas",accent:"#818CF8",glow:"rgba(129,140,248,.6)",bg:"linear-gradient(135deg,#05051a,#0a0a2e,#10104a)",icon:"🌟"},
    reves:   {emoji:"🔴",tagline:"STRANGER THINGS",desc:"Cielo carmesí, relámpagos violetas",accent:"#9333EA",glow:"rgba(147,51,234,.7)",bg:"linear-gradient(135deg,#1a0000,#3a0505,#2a0010)",icon:"🌑"},
    nieve:   {emoji:"🏔️",tagline:"SINNOH · MONTE CORONA",desc:"Aurora boreal, picos nevados y lago helado",accent:"#60A5FA",glow:"rgba(96,165,250,.6)",bg:"linear-gradient(135deg,#050820,#0f1840,#1e2a60)",icon:"❄️"},
    lavanda: {emoji:"👻",tagline:"KANTO · CIUDAD FANTASMA",desc:"Luna llena, lápidas y espíritus",accent:"#A855F7",glow:"rgba(168,85,247,.7)",bg:"linear-gradient(135deg,#08040e,#140828,#200c3e)",icon:"🌒"},
    basket:  {emoji:"🏀",tagline:"CANCHA LEGENDARIA",desc:"Luces, parquet y batalla a ritmo de final",accent:"#F59E0B",glow:"rgba(245,158,11,.6)",bg:"linear-gradient(135deg,#1a2438,#243b63,#6b3d14)",icon:"🏀"},
    bernabeu:{emoji:"🤍",tagline:"PALACIO BLANCO",desc:"Gradas brillando y césped de noche grande",accent:"#E5E7EB",glow:"rgba(229,231,235,.45)",bg:"linear-gradient(135deg,#10203a,#1f4f76,#cbd5e1)",icon:"⚽"},
    portal:  {emoji:"🌀",tagline:"GRIETA OSCURA",desc:"Ecos rojos, energía púrpura y otra dimensión",accent:"#A855F7",glow:"rgba(168,85,247,.68)",bg:"linear-gradient(135deg,#120018,#2c0b45,#18031f)",icon:"🌀"},
    grandline:{emoji:"🏴‍☠️",tagline:"GRAND LINE",desc:"Océano salvaje, velas al viento y aventura total",accent:"#60A5FA",glow:"rgba(96,165,250,.62)",bg:"linear-gradient(135deg,#123b63,#1b5d91,#ff8a3d)",icon:"🏴‍☠️"},
  };
  const SC_INFO = SCENARIOS.map((sc, idx) => {
    const st = SC_STYLES[sc.name] || {emoji:"🌍",tagline:sc.name.toUpperCase(),desc:"Un escenario misterioso",accent:"#3B82F6",glow:"rgba(59,130,246,.5)",bg:"linear-gradient(135deg,#0a0a2e,#1a1a4e)",icon:"⭐"};
    return {...st, idx, name: (_scLabels[sc.name]||sc.name), sky: sc.sky};
  });
  let sparks="";
  for(let i=0;i<18;i++){
    const x=Math.random()*100,y=Math.random()*100,d=1.5+Math.random()*3,dl=Math.random()*4,sz=1+Math.random()*2.5;
    const col=["#3B82F6","#60A5FA","#F59E0B","#A855F7"][i%4];
    sparks+=`<div style="position:absolute;left:${x}%;top:${y}%;width:${sz}px;height:${sz}px;background:${col};border-radius:50%;animation:twinkle ${d}s ease-in-out ${dl}s infinite;opacity:.45;"></div>`;
  }
  const cards=SC_INFO.map(si=>`
    <button onclick="sfxSel();pickScene(${si.idx})"
      style="border:none;cursor:pointer;padding:0;background:transparent;display:block;width:100%;border-radius:16px;overflow:hidden;
             box-shadow:0 4px 24px rgba(0,0,0,.6),0 0 0 1px rgba(255,255,255,.06);
             transition:transform .15s,box-shadow .15s;"
      onpointerdown="this.style.transform='scale(.94)';this.style.boxShadow='0 2px 10px rgba(0,0,0,.8),0 0 0 2px ${si.accent}'"
      onpointerup="this.style.transform='scale(1)';this.style.boxShadow='0 4px 24px rgba(0,0,0,.6),0 0 0 1px rgba(255,255,255,.06)'"
      onmouseenter="this.style.boxShadow='0 8px 32px ${si.glow},0 0 0 2px ${si.accent}'"
      onmouseleave="this.style.boxShadow='0 4px 24px rgba(0,0,0,.6),0 0 0 1px rgba(255,255,255,.06)'">
      <!-- Preview sky -->
      <div style="height:min(100px,22vw);background:${si.sky};position:relative;overflow:hidden;">
        <!-- Decorative shine -->
        <div style="position:absolute;top:-30%;left:-10%;width:120%;height:80%;background:radial-gradient(ellipse at 50% 0%,rgba(255,255,255,.18) 0%,transparent 70%);pointer-events:none;"></div>
        <!-- Big emoji center -->
        <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:min(3.2rem,10vw);filter:drop-shadow(0 4px 12px rgba(0,0,0,.5));">${si.icon}</div>
        <!-- Bottom fade -->
        <div style="position:absolute;bottom:0;left:0;right:0;height:40%;background:linear-gradient(0deg,rgba(0,0,0,.7),transparent);"></div>
        <!-- Tag top-right -->
        <div style="position:absolute;top:8px;right:8px;background:rgba(0,0,0,.6);color:${si.accent};font-family:'Roboto',sans-serif;font-weight:700;font-size:min(.6rem,2.2vw);letter-spacing:.08em;padding:3px 8px;border-radius:4px;border:1px solid ${si.accent}44;">${si.tagline}</div>
      </div>
      <!-- Info strip -->
      <div style="background:${si.bg};padding:10px 14px 12px;text-align:left;position:relative;">
        <div style="position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,${si.accent},transparent);opacity:.7;"></div>
        <div style="font-family:'Rajdhani',sans-serif;font-weight:700;font-size:min(1.1rem,4vw);color:#fff;letter-spacing:.06em;">${si.emoji} ${si.name.toUpperCase()}</div>
        <div style="font-size:min(.7rem,2.4vw);color:rgba(255,255,255,.55);margin-top:3px;font-weight:600;">${si.desc}</div>
        <!-- Arrow -->
        <div style="position:absolute;right:12px;bottom:50%;transform:translateY(50%);color:${si.accent};font-size:1.2rem;opacity:.7;">›</div>
      </div>
    </button>`).join("");

  return`<div style="position:absolute;inset:0;display:flex;flex-direction:column;background:radial-gradient(ellipse at 50% 0%,#0F172A 0%,#1E3A5F 80%);overflow:hidden;">
    ${sparks}
    <!-- Back button -->
    <button onclick="sfxMenu();go('select')" style="position:absolute;top:14px;left:14px;z-index:10;background:rgba(59,130,246,.12);border:1px solid rgba(59,130,246,.3);color:#60A5FA;font-family:'Roboto',sans-serif;font-size:.85rem;cursor:pointer;font-weight:700;padding:8px 16px;border-radius:6px;letter-spacing:.04em;">← ATRÁS</button>
    <!-- Header -->
    <div style="position:relative;z-index:2;padding:min(20px,4%) min(20px,4%) min(12px,3%);flex-shrink:0;text-align:center;">
      <div style="font-size:min(2.4rem,8vw);line-height:1;margin-bottom:8px;filter:drop-shadow(0 0 20px #F59E0B);">🗺️</div>
      <div style="font-family:'Rajdhani',Impact,sans-serif;font-size:min(1.8rem,6.5vw);color:#fff;font-weight:700;letter-spacing:.12em;text-shadow:0 0 30px rgba(245,158,11,.5);">ELIGE EL ESCENARIO</div>
      <div style="color:rgba(255,255,255,.4);font-size:min(.8rem,3vw);font-weight:700;letter-spacing:.08em;margin-top:4px;">¿DÓNDE COMBATIRÁN ${G.p1.name.toUpperCase()} Y ${(G.p2.isCPU?"LA CPU":G.p2.name.toUpperCase())}?</div>
      <div style="width:60px;height:2px;background:linear-gradient(90deg,#3B82F6,#60A5FA,#3B82F6);margin:10px auto 0;border-radius:2px;box-shadow:0 0 10px #3B82F6;"></div>
    </div>
    <!-- Grid -->
    <div style="position:relative;z-index:2;flex:1;overflow-y:auto;padding:0 min(16px,4%) min(14px,3%);">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:min(12px,2.5vw);margin-bottom:min(12px,2.5vw);">
        ${cards}
      </div>
      <!-- Random button -->
      <button onclick="sfxSel();pickScene(-1)"
        style="width:100%;border:none;cursor:pointer;background:linear-gradient(135deg,#92400E,#F59E0B,#D97706);color:#fff;font-family:'Roboto',sans-serif;font-weight:700;font-size:min(1rem,4vw);letter-spacing:.06em;padding:min(16px,4%) 20px;border-radius:12px;box-shadow:0 4px 24px rgba(245,158,11,.5);transition:transform .1s,filter .1s;display:flex;align-items:center;justify-content:center;gap:12px;"
        onpointerdown="this.style.transform='scale(.97)';this.style.filter='brightness(.9)'"
        onpointerup="this.style.transform='scale(1)';this.style.filter='brightness(1)'">
        <span style="font-size:min(1.4rem,5vw);">🎲</span>
        <span>¡SORPRÉNDEME! (ALEATORIO)</span>
      </button>
    </div>
  </div>`;
}
,
profiles(){ return screenProfiles(); },
newprofile(){ return screenNewProfile(); },
viewprofile(){ return screenViewProfile(); }
};

// ========================================
// GAME LOGIC
// ========================================
function sMode(m){
  G.mode=m;
  G.cstep=1;
  G.sel=[];
  G.sfor=1;
  G.pvpk=null;
  G.modal=null;
  G.pact=null;
  const activeProf=typeof getActiveProfile==="function"?getActiveProfile():null;

  if(m==="cpu"){
    if(!activeProf||typeof profileToPlayer!=="function"){go("profiles");return;}
    G.p1=profileToPlayer(activeProf);
    G.p2={name:"CPU",avatar:7,isCPU:true};
    go("select");
    return;
  }

  if(!activeProf||typeof profileToPlayer!=="function"){go("profiles");return;}
  G.p1=profileToPlayer(activeProf);
  G.p2=null;
  G.cstep=2;
  go("create");
}
function sAv(i){
  const inp=document.getElementById("cname");
  if(inp)G._draftName=inp.value;
  if(G.cstep===1)G.av1=i;else G.av2=i;
  render();
  requestAnimationFrame(()=>{
    const inp2=document.getElementById("cname");
    if(inp2){
      if(G._draftName)inp2.value=G._draftName;
      // Don't steal focus
    }
  });
}
function bkCreate(){go("mode");}
function cNext(){
  const inp=document.getElementById("cname");
  let nm=inp?inp.value.trim():"";
  if(!nm){
    // Shake the input to signal it's required
    if(inp){inp.style.border="2px solid #EF4444";inp.style.animation="shake .4s";inp.focus();setTimeout(()=>{inp.style.border="2px solid #E2E8F0";inp.style.animation="";},500);}
    return;
  }
  if(G.cstep===1){G.p1={name:nm,avatar:G.av1};if(G.mode==="pvp"){G.cstep=2;render();}else{G.p2={name:"CPU",avatar:7,isCPU:true};G.sel=[];G.sfor=1;go("select");}}
  else{G.p2={name:nm,avatar:G.av2};G.sel=[];G.sfor=1;go("select");}
}
function tPk(id){const pk=PKS.find(p=>p.id===id);G.pvpk=pk;const i=G.sel.findIndex(s=>s.id===id);if(i>=0)G.sel.splice(i,1);else if(G.sel.length<3)G.sel.push(pk);render();}
function dePk(id){sfxSel();const i=G.sel.findIndex(s=>s.id===id);if(i>=0){G.sel.splice(i,1);if(G.pvpk&&G.pvpk.id===id)G.pvpk=null;}render();}
function modalAct(id){
  const iS=!!G.sel.find(s=>s.id===id);
  if(iS){dePk(id);G.modal=null;render();return;}
  if(G.sel.length<3){sfxSel();const pk=PKS.find(p=>p.id===id);if(pk)G.sel.push(pk);G.modal=null;render();}
}
function cSel(){
  if(G.sel.length<3)return;
  const team=G.sel.map(pk=>({...pk,currentHp:pk.hp,ppLeft:pk.moves.map(m=>m.pp)}));
  if(G.sfor===1){
    G.p1.team=team;
    if(G.mode==="cpu"){
      const u=team.map(p=>p.id);
      // CPU picks a themed team based on difficulty
      const affinities={
        fire:[257,157,244,6,59,126,146,78,5,136,38,77],
        water:[260,245,382,9,130,131,121,55,73,87,62,99],
        psychic:[386,282,196,249,150,65,97,121,124,80,103,49],
        ghost:[354,200,94,93,92],
        dragon:[445,487,484,483,644,643,646,384,373,376,149],dark:[635,571,491,248,229,197,359,332,215],psychic:[488,482,481,480,386,282,196,249,150,65],
        dark:[248,229,197,359,332,215,198,262],
        steel:[376,306,227,205,212,208,379,374],
        electric:[243,310,181,135,125,26,82,125],
        ice:[378,365,362,221,238,131,87,124],
        fighting:[297,286,214,68,107,106,237,66],
        grass:[254,192,182,3,154,45,103,114],
        ghost:[354,200,94,93,92],
        dragon:[149,148,147],                    // Dragonite,Dragonair,Dratini
        fighting:[68,57,107,106,62],             // Machamp,Primeape...
        random:null
      };
      const affinityKeys=Object.keys(affinities);
      const chosenAff=G.diff==="hard"
        ? affinityKeys[Math.floor(Math.random()*(affinityKeys.length-1))] // hard: themed
        : "random";
      let cpuPool;
      if(chosenAff==="random"||!affinities[chosenAff]){
        cpuPool=PKS.filter(p=>!u.includes(p.id)).sort(()=>Math.random()-.5).slice(0,3);
      } else {
        const ids=affinities[chosenAff];
        const themed=ids.map(id=>PKS.find(p=>p.id===id)).filter(Boolean).filter(p=>!u.includes(p.id));
        cpuPool=themed.slice(0,3);
        // Fill with random if not enough
        if(cpuPool.length<3){
          const extra=PKS.filter(p=>!u.includes(p.id)&&!cpuPool.find(x=>x.id===p.id)).sort(()=>Math.random()-.5);
          cpuPool=[...cpuPool,...extra].slice(0,3);
        }
      }
      const av=cpuPool;
      G.p2.team=av.map(pk=>({...pk,currentHp:pk.hp,ppLeft:pk.moves.map(m=>m.pp)}));
      go("scenepick");
    } else {
      G.sel=[];G.sfor=2;G.pvpk=null;go("select");
    }
  } else {
    G.p2.team=team;
    go("scenepick");
  }
}

// ══════════════════════════════════════════════════════

function pickScene(idx){
  if(idx===-1) G.scenario=SCENARIOS[Math.floor(Math.random()*SCENARIOS.length)];
  else G.scenario=SCENARIOS[idx];
  sBattle();
}