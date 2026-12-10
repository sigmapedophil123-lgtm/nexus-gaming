const games=[
{id:"snake",name:"Neon Snake",cat:"Arcade",icon:"🐍",tag:"CLASSIC",rating:"9.2",desc:"Eat the glowing dots. Don't hit the wall or yourself.",cover:"linear-gradient(135deg,#123f45,#137c70)",pop:10},
{id:"pong",name:"Cyber Pong",cat:"Arcade",icon:"🏓",tag:"ARCADE",rating:"8.9",desc:"A neon spin on the original arcade showdown.",cover:"linear-gradient(135deg,#25205a,#394bb0)",pop:9},
{id:"2048",name:"2048",cat:"Puzzle",icon:"🔢",tag:"BRAIN TEASER",rating:"9.4",desc:"Slide, combine matching tiles, and reach 2048.",cover:"linear-gradient(135deg,#68432b,#c17b38)",pop:8},
{id:"memory",name:"Memory Match",cat:"Puzzle",icon:"🧠",tag:"QUICK PLAY",rating:"8.7",desc:"Flip the cards and find every matching pair.",cover:"linear-gradient(135deg,#3b245e,#8854a8)",pop:7},
{id:"reaction",name:"Reaction Test",cat:"Casual",icon:"⚡",tag:"CHALLENGE",rating:"9.1",desc:"Wait for green. Then click as fast as you can.",cover:"linear-gradient(135deg,#6b292b,#d44f51)",pop:6},
{id:"clicker",name:"Cosmic Clicker",cat:"Casual",icon:"🌌",tag:"QUICK PLAY",rating:"8.5",desc:"Build your score one click at a time.",cover:"linear-gradient(135deg,#142c55,#3b64a0)",pop:5},
{id:"breakout",name:"Brick Breaker",cat:"Action",icon:"🧱",tag:"ARCADE",rating:"8.9",desc:"Keep the ball alive and smash every brick.",cover:"linear-gradient(135deg,#5b2c26,#c45b38)",pop:4},
{id:"mines",name:"Minefield",cat:"Strategy",icon:"💣",tag:"THINK AHEAD",rating:"8.8",desc:"Clear the board without hitting a hidden mine.",cover:"linear-gradient(135deg,#34414c,#657b8a)",pop:3}
,{id:"tictactoe",name:"Tic-Tac-Toe",cat:"Strategy",icon:"❎",tag:"2 PLAYER",rating:"9.0",desc:"Challenge a friend to the timeless Xs and Os game.",cover:"linear-gradient(135deg,#17465a,#347e91)",pop:16},
{id:"aim",name:"Aim Trainer",cat:"Action",icon:"🎯",tag:"SKILL",rating:"9.1",desc:"Hit as many targets as you can before time runs out.",cover:"linear-gradient(135deg,#5b273e,#b64b72)",pop:15},
{id:"whack",name:"Whack-a-Mole",cat:"Arcade",icon:"🔨",tag:"ARCADE",rating:"8.8",desc:"Catch the moles before they disappear.",cover:"linear-gradient(135deg,#31512b,#6b9b48)",pop:14},
{id:"lights",name:"Lights Out",cat:"Puzzle",icon:"💡",tag:"BRAIN TEASER",rating:"8.7",desc:"Turn every light off. Each move changes nearby tiles.",cover:"linear-gradient(135deg,#4c3b20,#b38a39)",pop:13},
{id:"math",name:"Math Rush",cat:"Casual",icon:"➗",tag:"CHALLENGE",rating:"8.6",desc:"Solve as many quick-fire sums as possible in 30 seconds.",cover:"linear-gradient(135deg,#1e3d64,#397db1)",pop:12},
{id:"coin",name:"Coin Flip Arena",cat:"Casual",icon:"🪙",tag:"QUICK PLAY",rating:"8.2",desc:"Call heads or tails and test your luck.",cover:"linear-gradient(135deg,#5a4921,#ad8a3c)",pop:11},
{id:"dodge",name:"Meteor Dodge",cat:"Action",icon:"☄️",tag:"SURVIVAL",rating:"8.9",desc:"Dodge falling meteors and survive for as long as possible.",cover:"linear-gradient(135deg,#33204d,#7545a4)",pop:10.5},
{id:"color",name:"Color Memory",cat:"Puzzle",icon:"🎨",tag:"MEMORY",rating:"8.5",desc:"Repeat the growing sequence of flashing colors.",cover:"linear-gradient(135deg,#1c4c48,#388c7f)",pop:10}
,
{id:"flappy",name:"Neon Flap",cat:"Arcade",icon:"🐤",tag:"ENDLESS",rating:"9.3",desc:"Fly through neon gates and chase your best score.",cover:"linear-gradient(135deg,#102b53,#267e9c)",pop:30},
{id:"invaders",name:"Space Invaders",cat:"Action",icon:"👾",tag:"CLASSIC",rating:"9.5",desc:"Defend the galaxy from waves of pixel invaders.",cover:"linear-gradient(135deg,#171c50,#583f9a)",pop:29},
{id:"runner",name:"Cyber Runner",cat:"Action",icon:"🏃",tag:"ENDLESS",rating:"9.2",desc:"Jump over obstacles and survive the endless track.",cover:"linear-gradient(135deg,#40204e,#b14b75)",pop:28},
{id:"stack",name:"Perfect Stack",cat:"Casual",icon:"🧱",tag:"SKILL",rating:"9.0",desc:"Drop moving blocks and build the tallest tower.",cover:"linear-gradient(135deg,#25445a,#4c9caa)",pop:27},
{id:"rps",name:"Rock Paper Scissors",cat:"Casual",icon:"✊",tag:"QUICK PLAY",rating:"8.8",desc:"Take on the computer in the ultimate quick duel.",cover:"linear-gradient(135deg,#4d2d62,#9461a8)",pop:26},
{id:"typing",name:"Typing Blitz",cat:"Puzzle",icon:"⌨️",tag:"SKILL",rating:"9.1",desc:"Type the words before the clock runs out.",cover:"linear-gradient(135deg,#1b4650,#398f88)",pop:25},
{id:"higher",name:"Higher or Lower",cat:"Strategy",icon:"🃏",tag:"BRAIN TEASER",rating:"8.7",desc:"Guess whether the next card will be higher or lower.",cover:"linear-gradient(135deg,#4d2e27,#a65b3b)",pop:24},
{id:"simon",name:"Simon Sequence",cat:"Puzzle",icon:"🔴",tag:"MEMORY",rating:"9.0",desc:"Repeat an increasingly tricky sequence of lights.",cover:"linear-gradient(135deg,#253b68,#4e79b8)",pop:23},
{id:"defender",name:"Pixel Defender",cat:"Action",icon:"🛡️",tag:"SURVIVAL",rating:"9.2",desc:"Protect your base from incoming falling enemies.",cover:"linear-gradient(135deg,#243d31,#4b9163)",pop:22},
{id:"sudoku",name:"Mini Sudoku",cat:"Puzzle",icon:"🔢",tag:"BRAIN TEASER",rating:"9.1",desc:"Solve a compact number puzzle using logic.",cover:"linear-gradient(135deg,#3b4050,#7886a0)",pop:21},
// New games: each has its own gameplay system
{id:"drift",name:"Drift Circuit",cat:"Racing",icon:"🏎️",tag:"RACING",rating:"9.4",desc:"Steer around a neon circuit, collect checkpoints and dodge traffic.",cover:"linear-gradient(135deg,#8b3c43,#ff9b80)",pop:31},
{id:"platform",name:"Skybound",cat:"Adventure",icon:"🪂",tag:"PLATFORMER",rating:"9.4",desc:"Run, jump between platforms and collect stars without falling.",cover:"linear-gradient(135deg,#245d91,#86caff)",pop:30},
{id:"towerdef",name:"Last Stand TD",cat:"Strategy",icon:"🏰",tag:"TOWER DEFENCE",rating:"9.5",desc:"Place turrets, stop enemy waves and protect your base.",cover:"linear-gradient(135deg,#326a4b,#a3edb5)",pop:29},
{id:"dungeon",name:"Dungeon Quest",cat:"Adventure",icon:"🗝️",tag:"DUNGEON",rating:"9.3",desc:"Explore a maze, grab the key, avoid monsters and escape.",cover:"linear-gradient(135deg,#59458e,#c4a4ff)",pop:28},
{id:"goalkeeper",name:"Penalty Keeper",cat:"Sports",icon:"🥅",tag:"SPORTS",rating:"9.2",desc:"Read the striker and dive left, centre or right to save penalties.",cover:"linear-gradient(135deg,#326a4b,#a3edb5)",pop:27},
{id:"wordsmith",name:"Wordsmith",cat:"Puzzle",icon:"⌨️",tag:"TYPING",rating:"9.2",desc:"Type real words quickly to build a streak before time runs out.",cover:"linear-gradient(135deg,#59458e,#c4a4ff)",pop:26},
{id:"safecode",name:"Safe Cracker",cat:"Puzzle",icon:"🔐",tag:"LOGIC",rating:"9.3",desc:"Break a secret four-digit code using exact-match clues.",cover:"linear-gradient(135deg,#315b83,#9dd7ff)",pop:25},
{id:"bubble",name:"Bubble Lab",cat:"Arcade",icon:"🫧",tag:"PHYSICS",rating:"9.1",desc:"Pop moving bubbles, chain combos and beat the 30-second clock.",cover:"linear-gradient(135deg,#356b9b,#a6d9ff)",pop:24}
,{id:"sukunagojo",name:"Sukuna vs Gojo",cat:"Action",icon:"🥊",tag:"ANIME FIGHTER",rating:"9.8",desc:"Choose your fighter, master cursed techniques and win the ultimate duel.",cover:"linear-gradient(135deg,#251b49,#b33b58)",pop:40},
{id:"verity",name:"+1 Verity Evolution",cat:"Adventure",icon:"🟡",tag:"EVOLUTION SIM",rating:"9.7",desc:"Grow your yellow Verity, unlock 16 forms, defeat enemies and conquer 40 stages.",cover:"linear-gradient(135deg,#6e581c,#f4c84c)",pop:39}
,{id:"echoes",name:"Echoes of the Deep",cat:"Adventure",icon:"🌊",tag:"SONAR STEALTH",rating:"9.8",desc:"Pilot a tiny submarine through a dark ocean. Sonar reveals threats, but every pulse attracts predators.",cover:"linear-gradient(135deg,#062b48,#27a5b4)",pop:52}
,{id:"chronoheist",name:"Chrono Heist",cat:"Puzzle",icon:"⏳",tag:"TIME-LOOP PUZZLE",rating:"9.8",desc:"Sneak through a security maze, steal the time core and rewind your last moves to outsmart guards.",cover:"linear-gradient(135deg,#29214d,#8c76dc)",pop:51}
,{id:"alchemy",name:"Alchemy Atelier",cat:"Puzzle",icon:"⚗️",tag:"RECIPE DISCOVERY",rating:"9.7",desc:"Experiment with strange ingredients, discover reactions and solve the Grand Alchemist's recipe book.",cover:"linear-gradient(135deg,#3b244e,#d28d65)",pop:50}
,{id:"mecharena",name:"Mech Arena: Salvage",cat:"Action",icon:"🤖",tag:"TWIN-STICK SURVIVAL",rating:"9.8",desc:"Pilot a scrapyard mech, survive enemy waves, collect salvage and build a devastating loadout.",cover:"linear-gradient(135deg,#26343e,#d18b46)",pop:49},
{id:"lastsignal",name:"GRANNY: THE OLD HOUSE",cat:"Horror",icon:"🏚️",tag:"FIRST-PERSON SURVIVAL HORROR",rating:"10.0",desc:"Escape a locked house by finding three items while a monster hunts you.",cover:"linear-gradient(135deg,#090b10,#7d1e2b)",pop:60}
];
const $=s=>document.querySelector(s);let view="home",category="All",query="",sort="popular",active=null,clean=null;
let soundOn=true,audioCtx=null;
const PROFILE_KEY="sigeon-player-profile-v2";
let profile={xp:0,totalGames:0,streak:0,lastDay:"",dailyDay:"",dailyGames:[],rewardedToday:[]};
try{profile={...profile,...JSON.parse(localStorage.getItem(PROFILE_KEY)||"{}")}}catch(e){}
let sessionStarted=0;
function todayKey(){const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function saveProfile(){localStorage.setItem(PROFILE_KEY,JSON.stringify(profile))}
function profileLevel(){return Math.floor(Math.sqrt(Math.max(0,profile.xp)/180))+1}
function profileProgress(){const level=profileLevel();return {level,now:profile.xp-(level-1)*(level-1)*180,next:level*level*180}}
function profileUI(){
 const p=profileProgress(),el=$("#playerLevel"),bar=$("#playerProgress"),xp=$("#playerXp"),quest=$("#dailyQuest");
 if(el)el.textContent="LVL "+p.level;
 if(bar)bar.style.width=Math.min(100,p.now/(p.next-(p.level-1)*(p.level-1)*180)*100)+"%";
 if(xp)xp.textContent=profile.xp+" XP";
 if(quest){if(profile.dailyDay!==todayKey()){profile.dailyDay=todayKey();profile.dailyGames=[];profile.rewardedToday=[];saveProfile()}quest.textContent="DAILY QUEST · PLAY 3 DIFFERENT GAMES · "+Math.min(3,profile.dailyGames.length)+"/3"+(profile.dailyGames.length>=3?" · COMPLETE ✓":"")}
}
function profileToast(message){let t=$("#profileToast");if(!t){t=document.createElement("div");t.id="profileToast";document.body.appendChild(t)}t.textContent=message;t.classList.add("show");clearTimeout(profileToast.timer);profileToast.timer=setTimeout(()=>t.classList.remove("show"),2600)}
function finishSession(){
 if(!active||!sessionStarted)return;
 const id=active,seconds=Math.max(0,Math.floor((Date.now()-sessionStarted)/1000)),day=todayKey();sessionStarted=0;
 if(profile.dailyDay!==day){profile.dailyDay=day;profile.dailyGames=[];profile.rewardedToday=[]}
 let reward=0;
 if(seconds>=20&&!profile.rewardedToday.includes(id)){reward=Math.min(60,5+Math.floor(seconds/10)*2);profile.rewardedToday.push(id)}
 if(seconds>=20){
  if(!profile.dailyGames.includes(id))profile.dailyGames.push(id);
  profile.totalGames++;
  if(profile.lastDay!==day){const prev=new Date(day+"T12:00:00");prev.setDate(prev.getDate()-1);const yesterday=prev.getFullYear()+"-"+String(prev.getMonth()+1).padStart(2,"0")+"-"+String(prev.getDate()).padStart(2,"0");profile.streak=profile.lastDay===yesterday?profile.streak+1:1;profile.lastDay=day}
 }
 if(profile.dailyGames.length>=3&&!profile.dailyGames.includes("daily-bonus")){profile.dailyGames.push("daily-bonus");reward+=50;profileToast("DAILY QUEST COMPLETE · +"+reward+" XP")}else if(reward)profileToast("SESSION COMPLETE · +"+reward+" XP");
 profile.xp+=reward;saveProfile();profileUI();
}
function tone(freq=440,duration=.07,type="sine",volume=.045){if(!soundOn)return;try{audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();if(audioCtx.state==="suspended")audioCtx.resume();const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type=type;o.frequency.value=freq;g.gain.setValueAtTime(volume,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+duration);o.connect(g);g.connect(audioCtx.destination);o.start();o.stop(audioCtx.currentTime+duration)}catch(e){}}
document.addEventListener("click",e=>{if(e.target.closest("button"))tone(e.target.closest("[data-play]")?620:420,.055,"triangle",.025)});

let favs=JSON.parse(localStorage.getItem("nx-favs")||"[]"),recent=JSON.parse(localStorage.getItem("nx-recent")||"[]");

const artColors={snake:["#20d6b0","#126b70"],pong:["#a78bfa","#4338a8"],"2048":["#ffc078","#9a542d"],memory:["#d8a4ff","#653c91"],reaction:["#ff8b8b","#9b344b"],clicker:["#b6a5ff","#344b9c"],breakout:["#ff9b72","#8c382e"],mines:["#b9d1df","#435a6d"],tictactoe:["#72d9f4","#23627b"],aim:["#ff8ab5","#873b62"],whack:["#a9e879","#386c35"],lights:["#ffe18a","#86652c"],math:["#86caff","#245d91"],coin:["#ffe18a","#876326"],dodge:["#d5a0ff","#573b91"],color:["#8ef0d1","#226d66"],flappy:["#83ddff","#1c6287"],invaders:["#b5a0ff","#453a91"],runner:["#ff9ac2","#813b66"],stack:["#9ce4f1","#286d7c"],rps:["#d4a3ff","#623b83"],typing:["#8ce9d9","#226c70"],higher:["#ffc39b","#874b35"],simon:["#a7c3ff","#36588f"],defender:["#a3edb5","#326a4b"],sudoku:["#c5d0e8","#4b5877"]};
const artMarks={
snake:'<path d="M-42 5h24c17 0 17-28 34-28h18c15 0 15 27 0 27h-7" fill="none" stroke="url(#mark)" stroke-width="13" stroke-linecap="round"/><circle cx="36" cy="4" r="5" fill="#fff"/>',
pong:'<rect x="-47" y="-35" width="9" height="70" rx="4" fill="url(#mark)"/><rect x="38" y="-35" width="9" height="70" rx="4" fill="url(#mark)"/><circle cx="0" cy="-2" r="13" fill="#fff"/><path d="M0-55V55" stroke="#fff" stroke-dasharray="5 8" opacity=".5"/>',
"2048":'<rect x="-43" y="-43" width="38" height="38" rx="8" fill="#fff" opacity=".45"/><rect x="5" y="-43" width="38" height="38" rx="8" fill="url(#mark)"/><rect x="-43" y="5" width="38" height="38" rx="8" fill="url(#mark)"/><rect x="5" y="5" width="38" height="38" rx="8" fill="#fff" opacity=".8"/><path d="M24 13v22M13 24h22" stroke="#6b442b" stroke-width="5" stroke-linecap="round"/>',
memory:'<rect x="-42" y="-38" width="34" height="42" rx="7" fill="url(#mark)"/><rect x="8" y="-38" width="34" height="42" rx="7" fill="#fff" opacity=".8"/><rect x="-42" y="12" width="34" height="42" rx="7" fill="#fff" opacity=".45"/><rect x="8" y="12" width="34" height="42" rx="7" fill="url(#mark)"/><path d="M-25-18l8 8m-8 0 8-8M17 29l8 8m-8 0 8-8" stroke="#fff" stroke-width="3"/>',
reaction:'<path d="M8-55L-34 7h28l-8 48L35-12H7z" fill="url(#mark)" stroke="#fff" stroke-width="2"/>',
clicker:'<circle r="39" fill="url(#mark)"/><ellipse rx="65" ry="20" transform="rotate(-25)" fill="none" stroke="#fff" stroke-width="5" opacity=".8"/><circle cx="-13" cy="-14" r="8" fill="#fff" opacity=".7"/>',
breakout:'<g fill="url(#mark)" stroke="#fff" stroke-opacity=".6"><rect x="-48" y="-36" width="27" height="14" rx="3"/><rect x="-15" y="-36" width="27" height="14" rx="3"/><rect x="18" y="-36" width="27" height="14" rx="3"/><rect x="-48" y="-17" width="27" height="14" rx="3"/><rect x="-15" y="-17" width="27" height="14" rx="3"/><rect x="18" y="-17" width="27" height="14" rx="3"/></g><circle cx="4" cy="10" r="8" fill="#fff"/><path d="M-40 42h80" stroke="#fff" stroke-width="8" stroke-linecap="round"/>',
mines:'<rect x="-34" y="-34" width="68" height="68" rx="12" fill="url(#mark)"/><circle r="17" fill="#17283c"/><path d="M0-48v14M0 34v14M-48 0h14M34 0h14M-34-34l10 10M24 24l10 10M34-34L24-24M-24 24l-10 10" stroke="#fff" stroke-width="6" stroke-linecap="round"/>',
tictactoe:'<path d="M-22-48L22 48M22-48L-22 48" stroke="url(#mark)" stroke-width="12" stroke-linecap="round"/><circle r="34" fill="none" stroke="#fff" stroke-width="8"/>',
aim:'<circle r="43" fill="none" stroke="url(#mark)" stroke-width="10"/><circle r="23" fill="none" stroke="#fff" stroke-width="7"/><circle r="7" fill="#fff"/><path d="M0-58V-35M0 35v23M-58 0h23M35 0h23" stroke="#fff" stroke-width="5"/>',
whack:'<path d="M-30 20c-20-30 4-55 27-40 17-25 46-5 35 18l-12 30h-42z" fill="url(#mark)"/><circle cx="-10" cy="-8" r="4" fill="#172b35"/><circle cx="16" cy="-8" r="4" fill="#172b35"/><path d="M-5 7q8 8 16 0" fill="none" stroke="#172b35" stroke-width="3"/>',
lights:'<path d="M-23-8a23 23 0 1 1 46 0c0 12-10 17-10 28h-26c0-11-10-16-10-28z" fill="url(#mark)"/><path d="M-12 29h24M-9 37h18M0-58v-12M-48-8h-12M48-8h12M-37-43l-9-9M37-43l9-9" stroke="#fff" stroke-width="5" stroke-linecap="round"/>',
math:'<path d="M-35-42h70M-35 42h70M0-55v110" stroke="url(#mark)" stroke-width="9" stroke-linecap="round"/><path d="M-24-20h17m-8-9v18M15 22l18 18m0-18L15 40" stroke="#fff" stroke-width="7" stroke-linecap="round"/>',
coin:'<circle r="45" fill="url(#mark)" stroke="#ffe8a6" stroke-width="5"/><circle r="33" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/><path d="M0-23v46M-13-12h20q13 0 7 11-2 4-14 4h-8q-8 0-8 8t9 8h20" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>',
dodge:'<path d="M0-50L43 34H-43z" fill="url(#mark)" stroke="#fff" stroke-width="3"/><path d="M0-24v30" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cy="20" r="4" fill="#fff"/>',
color:'<path d="M0-50C-60-50-62 22-10 48c13 7 23-3 15-15-7-10 2-17 13-13 22 8 32-8 32-25C50-29 28-50 0-50z" fill="url(#mark)"/><circle cx="-20" cy="-13" r="6" fill="#fff"/><circle cx="9" cy="-27" r="6" fill="#fff"/><circle cx="27" cy="-5" r="6" fill="#fff"/>',
flappy:'<path d="M-45 5q28-45 57 0 18 27 38 1-13 51-51 26-24-15-44-27z" fill="url(#mark)"/><circle cx="19" cy="-4" r="5" fill="#fff"/><path d="M-5 4l-22 18" stroke="#fff" stroke-width="5" stroke-linecap="round"/>',
invaders:'<path d="M-40-18h18v-14h44v14h18v36H22v14h-44V18h-18z" fill="url(#mark)" stroke="#fff" stroke-width="3"/><circle cx="-15" cy="-3" r="5" fill="#fff"/><circle cx="15" cy="-3" r="5" fill="#fff"/><path d="M-25 38l-12 15m62-15 12 15" stroke="#fff" stroke-width="6"/>',
runner:'<circle cx="5" cy="-33" r="13" fill="url(#mark)"/><path d="M0-17l-15 25 24 10 18 25M-12 4l-25 8M7 17l-23 32" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>',
stack:'<path d="M-42 28h84v19h-84zM-32 4h64v18h-64zM-22-20h44v18h-44zM-12-44h24v18h-24z" fill="url(#mark)" stroke="#fff" stroke-opacity=".7" stroke-width="2"/>',
rps:'<path d="M-37-18l20-28h34l20 28-10 45h-54z" fill="url(#mark)" stroke="#fff" stroke-width="3"/><path d="M-15-5h30M0-20v40" stroke="#fff" stroke-width="6" stroke-linecap="round"/>',
typing:'<rect x="-49" y="-31" width="98" height="62" rx="9" fill="url(#mark)" stroke="#fff" stroke-width="3"/><g fill="#fff"><rect x="-35" y="-17" width="13" height="10" rx="2"/><rect x="-14" y="-17" width="13" height="10" rx="2"/><rect x="7" y="-17" width="13" height="10" rx="2"/><rect x="28" y="-17" width="10" height="10" rx="2"/><rect x="-35" y="1" width="73" height="10" rx="2"/></g>',
higher:'<rect x="-38" y="-48" width="76" height="96" rx="9" fill="url(#mark)" stroke="#fff" stroke-width="3"/><path d="M0-28v56M-20 0h40" stroke="#fff" stroke-width="7" stroke-linecap="round"/>',
simon:'<path d="M-4-48a48 48 0 0 0-44 48h44z" fill="#f36b83"/><path d="M4-48a48 48 0 0 1 44 48H4z" fill="#6baeff"/><path d="M-48 4a48 48 0 0 0 48 44V4z" fill="#f3ce68"/><path d="M48 4A48 48 0 0 1 0 52V4z" fill="#69d6a0"/>',
defender:'<path d="M0-52l42 16v31q0 37-42 58Q-42 32-42-5v-31z" fill="url(#mark)" stroke="#fff" stroke-width="3"/><path d="M-20 0l14 14 28-32" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>',
sudoku:'<rect x="-43" y="-43" width="86" height="86" rx="8" fill="url(#mark)" stroke="#fff" stroke-width="3"/><path d="M-14-43v86M14-43v86M-43-14h86M-43 14h86" stroke="#fff" stroke-width="3" opacity=".85"/><g fill="#fff" font-size="18" font-weight="bold" text-anchor="middle"><text x="-28" y="-20">1</text><text x="0" y="8">2</text><text x="28" y="36">3</text></g>'
};
function coverArt(g){
 const palette=[["#75d9ff","#24517d"],["#8ff0dc","#246d75"],["#ff9b80","#8b3c43"],["#c4a4ff","#59458e"],["#f7c878","#8a5c2e"],["#ffe18a","#86652c"],["#86caff","#245d91"],["#a4e7b5","#326a4b"]],index=Math.max(0,games.findIndex(x=>x.id===g.id)-26),[a,b]=artColors[g.id]||palette[index%palette.length],mark=artMarks[g.id]||'<text x="0" y="16" text-anchor="middle" font-size="66">'+g.icon+'</text>';
 return '<svg class="cover-art" viewBox="0 0 240 150" role="img" aria-label="'+g.name+' artwork" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="bg-'+g.id+'" x1="0" y1="0" x2="1" y2="1"><stop stop-color="'+b+'"/><stop offset="1" stop-color="#101b35"/></linearGradient><linearGradient id="mark" x1="0" y1="0" x2="1" y2="1"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient><filter id="glow-'+g.id+'"><feGaussianBlur stdDeviation="5"/></filter></defs><rect width="240" height="150" fill="url(#bg-'+g.id+')"/><circle cx="120" cy="74" r="61" fill="none" stroke="'+a+'" stroke-opacity=".2"/><circle cx="120" cy="74" r="46" fill="none" stroke="#fff" stroke-opacity=".12" stroke-dasharray="3 7"/><circle cx="120" cy="74" r="37" fill="'+a+'" opacity=".22" filter="url(#glow-'+g.id+')"/><g transform="translate(120 74)">'+mark+'</g><g fill="#fff" opacity=".65"><circle cx="22" cy="24" r="1.5"/><circle cx="211" cy="35" r="1"/><circle cx="39" cy="119" r="1"/><circle cx="197" cy="122" r="1.5"/></g><path d="M0 137Q60 119 120 137T240 137" fill="none" stroke="'+a+'" stroke-opacity=".35" stroke-width="2"/></svg>';
}

function render(){let arr=games.filter(g=>(category==="All"||g.cat===category)&&[g.name,g.cat,g.desc].join(" ").toLowerCase().includes(query));if(view==="favorites")arr=arr.filter(g=>favs.includes(g.id));if(view==="recent")arr=arr.filter(g=>recent.includes(g.id)).sort((a,b)=>recent.indexOf(a.id)-recent.indexOf(b.id));if(sort==="az")arr.sort((a,b)=>a.name.localeCompare(b.name));else arr.sort((a,b)=>b.pop-a.pop);$("#count").textContent=arr.length+" GAMES";$("#games").innerHTML=arr.map(g=>'<article class="card"><div class="cover" style="--cover:'+g.cover+'"><span class="tag">'+g.tag+'</span>'+coverArt(g)+'<button class="fav '+(favs.includes(g.id)?"yes":"")+'" data-fav="'+g.id+'">'+(favs.includes(g.id)?"♥":"♡")+'</button></div><div class="card-info"><div class="card-title">'+g.name+'　<span style="font-size:10px;color:#a9c5d2">★ '+g.rating+'</span></div><p class="desc">'+g.desc+'</p><div class="card-bottom"><span class="category">'+g.cat+'</span><button class="play" data-play="'+g.id+'">PLAY NOW ↗</button></div></div></article>').join("");$("#empty").hidden=arr.length>0;$("#games").hidden=!arr.length;$("#sectionTitle").textContent=view==="favorites"?"Your favourites":view==="recent"?"Recently played":category==="All"?"Popular right now":category+" games"}
function setView(v){view=v;category="All";document.querySelectorAll("[data-view]").forEach(b=>b.classList.toggle("active",b.dataset.view===v));$("#crumb").textContent=v[0].toUpperCase()+v.slice(1);$("#sectionTitle").textContent=v==="favorites"?"Your favourites":v==="recent"?"Recently played":"Popular right now";render()}
document.querySelectorAll("[data-view]").forEach(b=>b.onclick=()=>setView(b.dataset.view));
document.querySelectorAll("[data-category]").forEach(b=>b.onclick=()=>{view="discover";category=b.dataset.category;$("#crumb").textContent=category;document.querySelectorAll("[data-view]").forEach(x=>x.classList.remove("active"));render()});
$("#search").oninput=e=>{query=e.target.value.toLowerCase();render()};$("#sort").onchange=e=>{sort=e.target.value;render()};
$("#games").onclick=e=>{let f=e.target.closest("[data-fav]"),p=e.target.closest("[data-play]");if(f){let id=f.dataset.fav;favs=favs.includes(id)?favs.filter(x=>x!==id):[...favs,id];localStorage.setItem("nx-favs",JSON.stringify(favs));render()}if(p)openGame(p.dataset.play)};
$("#explore").onclick=()=>$("#sectionTitle").scrollIntoView({behavior:"smooth"});
function openGame(id){if(window.sigeonRequireLogin&&!window.sigeonSession){showAccountGate();return}window.activeGameForLeaderboard=id;active=id;sessionStarted=Date.now();recent=[id,...recent.filter(x=>x!==id)].slice(0,15);localStorage.setItem("nx-recent",JSON.stringify(recent));let g=games.find(x=>x.id===id);$("#gameTitle").textContent=g.name;$("#description").textContent=g.desc;$("#playing").textContent="NOW PLAYING · "+g.cat.toUpperCase();$("#overlay").classList.add("open");launch(id)}
function closeGame(){
 if(!active&&!$("#overlay").classList.contains("open"))return;
 if(document.fullscreenElement){document.exitFullscreen().catch(()=>{});}
 $("#overlay .window").classList.remove("is-fullscreen");syncFullscreenButton();
 finishSession();
 if(clean){try{clean()}catch(err){console.error("Game cleanup:",err)}}
 clean=null;
 if(window.sigeonAutoSubmitScore)window.sigeonAutoSubmitScore();
 $("#stage").innerHTML="";
 $("#overlay").classList.remove("open");
 active=null;
 sessionStarted=0;
}
document.addEventListener("click",e=>{if(e.target.closest("#close")){e.preventDefault();e.stopPropagation();closeGame()}},true);
$("#overlay").addEventListener("click",e=>{if(e.target===$("#overlay"))closeGame()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&active&&!document.fullscreenElement&&!$("#overlay .window").classList.contains("is-fullscreen")){e.preventDefault();closeGame()}else if(e.key==="Escape"&&$("#overlay .window").classList.contains("is-fullscreen")){$("#overlay .window").classList.remove("is-fullscreen");syncFullscreenButton()}});
$("#restart").addEventListener("click",()=>{if(active)launch(active)});
function syncFullscreenButton(){const b=$("#fullscreen"),w=$("#overlay .window");if(!b||!w)return;const on=document.fullscreenElement===w||w.classList.contains("is-fullscreen");b.title=on?"Exit fullscreen":"Enter fullscreen";b.setAttribute("aria-label",b.title);b.classList.toggle("is-active",on)}
$("#fullscreen").addEventListener("click",async()=>{const w=$("#overlay .window");try{if(document.fullscreenElement===w)await document.exitFullscreen();else if(w.requestFullscreen)await w.requestFullscreen();else w.classList.toggle("is-fullscreen")}catch(err){w.classList.toggle("is-fullscreen")}syncFullscreenButton()});
document.addEventListener("fullscreenchange",syncFullscreenButton);
function menu(title,desc,label,fn){$("#stage").innerHTML='<div class="menu"><h3>'+title+'</h3><p>'+desc+'</p><button id="startGame">'+label+'</button></div>';$("#startGame").onclick=fn}
function canvas(w=500,h=340){$("#stage").innerHTML='<canvas width="'+w+'" height="'+h+'"></canvas>';return $("#stage canvas")}
function launch(id){
 if(clean)clean();clean=null;
 const hints={snake:"Arrow keys / WASD",pong:"W/S or ↑/↓","2048":"Arrow keys or WASD",memory:"Click two cards to match",reaction:"Click when green",clicker:"Click the glowing star",breakout:"Move with ← → or A/D",mines:"Click safe tiles · right-click to flag",tictactoe:"Click a square · two players",aim:"Click the targets",whack:"Click the mole",lights:"Click tiles to switch neighbours",math:"Choose the correct answer",coin:"Choose heads or tails",dodge:"Move with ← → or A/D",color:"Repeat the sequence",drift:"← → to steer · collect blue checkpoints",platform:"A/D or ← → to move · Space/W to jump",towerdef:"Click empty build pads to place turrets",dungeon:"Arrow keys / WASD to explore",goalkeeper:"Choose where to dive for each penalty",wordsmith:"Type the displayed word and press Enter",safecode:"Enter a 4-digit code · green = right place",bubble:"Click bubbles before they escape",sukunagojo:"A/D move · J attack · K cursed technique · Space dash",verity:"Tap Verity to gain power · evolve every second · defeat 40 stages",echoes:"Pilot with WASD or arrows. Press Space to ping sonar; collect five relics and avoid what hears you.",chronoheist:"Move with WASD or arrows. Collect the time core, reach the exit and press Z to rewind.",alchemy:"Select two ingredients to discover reactions. Find the four recipes in the field journal.",mecharena:"Move with WASD, aim with mouse and click to fire. Collect salvage and survive the waves.",lastsignal:"WASD move · SHIFT sprint · F flashlight · E hide in lockers · Find 4 fuses and escape."};
 $("#hint").textContent=hints[id]||"";
 ({snake,pong,"2048":game2048,memory,reaction,clicker,breakout,mines,tictactoe,aim,whack,lights,math,coin,dodge,color,flappy,invaders,runner,stack,rps,typing,higher,simon,defender,sudoku,drift,platform,towerdef,dungeon,goalkeeper,wordsmith,safecode,bubble,sukunagojo,verity,echoes,chronoheist,alchemy,mecharena,lastsignal}[id]||snake)();
}



function lastsignal(){
 const root=$("#stage");
 root.innerHTML='<div class="original-game last-signal ls-house"><div class="ls-top"><div><small>BLACKWOOD HOUSE · NIGHT 01</small><h2>GRANNY: THE OLD HOUSE</h2><p>You woke up in a locked house. She heard you fall. Find what you need and get out.</p></div><div class="ls-objective"><b id="lsFuses">OBJECTS 0 / 3</b><span id="lsPower">FLASHLIGHT 100%</span></div></div><div class="ls-gameframe"><canvas id="lsCanvas" width="780" height="440" aria-label="First person survival horror game"></canvas><div class="ls-crosshair">+</div><div class="ls-start" id="lsStart"><div class="ls-start-card"><small>BLACKWOOD HOUSE</small><h3>SHE IS STILL HERE.</h3><p>Find the rusty key, the fuse and the bolt cutters. Unlock the front door and escape.</p><button data-ls="begin">ENTER THE HOUSE</button></div></div></div><div class="ls-readout"><span id="lsStatus">Find the three escape items. Keep quiet.</span><span id="lsThreat">SHE IS LISTENING</span></div><div class="ls-inventory" id="lsInventory"></div><div class="ls-actions"><button data-ls="light">FLASHLIGHT [F]</button><button data-ls="hide">HIDE [E]</button><button data-ls="restart">RESTART</button></div><p class="og-help">WASD move · Mouse drag or ← → look · SHIFT run (noise) · CTRL crouch · F flashlight · E interact / hide. Headphones recommended.</p><div class="ls-touch"><button data-ls="left">◀</button><button data-ls="forward">▲</button><button data-ls="back">▼</button><button data-ls="right">▶</button><button data-ls="interact">E</button></div></div>';
 const canvas=root.querySelector("#lsCanvas"),g=canvas.getContext("2d"),W=780,H=440,N=19,$id=id=>root.querySelector("#"+id),keys={},rand=n=>Math.floor(Math.random()*n);
 let map=[],depths=[],player={x:1.5,y:1.5,a:0},granny={x:17.5,y:17.5,a:0},items=[],hides=[],battery=100,light=true,hidden=false,dead=false,won=false,started=false,noise=0,enemyTick=0,raf=0,last=0,steps=0,flash=0,shake=0,drag=false,lastX=0,touch={};
 const labels={key:"RUSTY KEY",fuse:"FUSE",cutters:"BOLT CUTTERS"},bag={key:false,fuse:false,cutters:false};
 function build(){
  map=Array.from({length:N},()=>Array(N).fill(1));let stack=[[1,1]],seen=new Set(["1,1"]);map[1][1]=0;
  while(stack.length){let [x,y]=stack[stack.length-1],opts=[[x+2,y],[x-2,y],[x,y+2],[x,y-2]].filter(([a,b])=>a>0&&b>0&&a<N-1&&b<N-1&&!seen.has(a+","+b));if(!opts.length){stack.pop();continue}let [nx,ny]=opts[rand(opts.length)];map[(y+ny)/2][(x+nx)/2]=0;map[ny][nx]=0;seen.add(nx+","+ny);stack.push([nx,ny])}
  for(const [x1,y1,x2,y2] of [[2,2,5,5],[12,2,16,5],[2,12,5,16],[12,12,16,16]])for(let y=y1;y<=y2;y++)for(let x=x1;x<=x2;x++)map[y][x]=0;
  for(const [x,y] of [[6,3],[11,3],[3,6],[15,6],[6,14],[11,14],[14,11]])map[y][x]=0;
  let open=[];for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++)if(!map[y][x]&&!(x===1&&y===1))open.push({x:x+.5,y:y+.5});
  const d=p=>Math.hypot(p.x-1.5,p.y-1.5),far=open.filter(p=>d(p)>7&&Math.hypot(p.x-17.5,p.y-17.5)>3).sort((a,b)=>d(b)-d(a));
  items=[{...far[Math.floor(far.length*.16)],type:"key",taken:false},{...far[Math.floor(far.length*.48)],type:"fuse",taken:false},{...far[Math.floor(far.length*.78)],type:"cutters",taken:false}];
  let hc=open.filter(p=>d(p)>4&&d(p)<15).sort((a,b)=>d(a)-d(b));hides=[hc[2],hc[Math.floor(hc.length*.55)],hc[hc.length-3]].filter(Boolean);
  granny={...open.filter(p=>d(p)>10).sort((a,b)=>d(b)-d(a))[0],a:Math.PI};
 }
 function hud(){let n=Object.values(bag).filter(Boolean).length;$id("lsFuses").textContent="OBJECTS "+n+" / 3";$id("lsPower").textContent="FLASHLIGHT "+Math.ceil(battery)+"%";$id("lsInventory").innerHTML=Object.keys(labels).map(k=>"<span>"+labels[k]+" <b>"+(bag[k]?"✓":"—")+"</b></span>").join("");let d=Math.hypot(granny.x-player.x,granny.y-player.y);$id("lsThreat").textContent=hidden?"SHE IS SEARCHING":d<3?"SHE IS RIGHT THERE":d<7?"FOOTSTEPS NEARBY":"SHE IS LISTENING";$id("lsThreat").style.color=d<4&&!hidden?"#ff465b":"#e7d4c2"}
 function wall(x,y){return !map[Math.floor(y)]||map[Math.floor(y)][Math.floor(x)]!==0}
 function reset(){build();player={x:1.5,y:1.5,a:0};battery=100;light=true;hidden=false;dead=false;won=false;started=false;noise=0;enemyTick=0;steps=0;flash=0;shake=0;Object.keys(bag).forEach(k=>bag[k]=false);$id("lsStart").classList.remove("gone");$id("lsStatus").textContent="Find the three escape items. Keep quiet.";hud();draw()}
 function hideNear(){return hides.some(p=>Math.hypot(p.x-player.x,p.y-player.y)<1.1)}
 function interact(){if(!started||dead||won)return;if(hidden){hidden=false;noise=.3;$id("lsStatus").textContent="You climb out. The floor creaks.";return}if(hideNear()){hidden=true;noise=0;$id("lsStatus").textContent="You hide in the wardrobe. Don't move.";return}for(let it of items)if(!it.taken&&Math.hypot(it.x-player.x,it.y-player.y)<1.1){it.taken=true;bag[it.type]=true;noise=.9;flash=.4;tone(650,.13);$id("lsStatus").textContent="You found the "+labels[it.type].toLowerCase()+". She heard that.";hud();return}if(Math.hypot(17.5-player.x,17.5-player.y)<1.5){if(Object.values(bag).every(Boolean)){won=true;$id("lsStatus").textContent="THE FRONT DOOR OPENS. RUN.";window.sigeonRecordScore?.("lastsignal",Math.max(100,10000-Math.floor(steps)*8));tone(940,.35)}else $id("lsStatus").textContent="The front door is chained. You are missing "+(3-Object.values(bag).filter(Boolean).length)+" items.";return}$id("lsStatus").textContent="Nothing here. Keep searching."}
 function toggleLight(){if(started&&!dead&&!won&&!hidden&&battery>0){light=!light;$id("lsStatus").textContent=light?"The flashlight clicks on. She can see the beam.":"You switch off the flashlight."}}
 function keydown(e){let k=e.key.toLowerCase();if(["arrowup","arrowdown","arrowleft","arrowright","shift","control"," "].includes(k))e.preventDefault();keys[k]=true;if(e.repeat)return;if(k==="f")toggleLight();if(k==="e")interact();if(k==="r"&&(dead||won))reset();if(k==="enter"&&!started){started=true;$id("lsStart").classList.add("gone");last=0}}
 function keyup(e){keys[e.key.toLowerCase()]=false}
 function visibleToGranny(){let dx=player.x-granny.x,dy=player.y-granny.y,d=Math.hypot(dx,dy);if(d>9||!light||hidden)return false;let a=Math.atan2(dy,dx),diff=Math.abs(Math.atan2(Math.sin(a-granny.a),Math.cos(a-granny.a)));if(diff>.95)return false;for(let t=.25;t<d;t+=.25)if(wall(granny.x+Math.cos(a)*t,granny.y+Math.sin(a)*t))return false;return true}
 function nextStep(from,to){let sx=Math.floor(from.x),sy=Math.floor(from.y),tx=Math.floor(to.x),ty=Math.floor(to.y),q=[[sx,sy]],prev=new Map([[sx+","+sy,null]]);while(q.length){let [x,y]=q.shift();if(x===tx&&y===ty)break;for(let [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){let nx=x+dx,ny=y+dy,k=nx+","+ny;if(!wall(nx+.5,ny+.5)&&!prev.has(k)){prev.set(k,x+","+y);q.push([nx,ny])}}}let k=tx+","+ty;if(!prev.has(k))return null;let p=prev.get(k);while(p&&p!==sx+","+sy){k=p;p=prev.get(k)}let [x,y]=k.split(",").map(Number);return{x:x+.5,y:y+.5}}
 function enemy(dt){enemyTick+=dt;if(enemyTick<.34)return;enemyTick=0;if(hidden)return;let d=Math.hypot(granny.x-player.x,granny.y-player.y),chase=noise>.08||visibleToGranny()||d<3.8;if(chase){let p=nextStep(granny,player);if(p){granny.a=Math.atan2(player.y-granny.y,player.x-granny.x);let sp=d<4?1.9:1.25;granny.x+=(p.x-granny.x)*Math.min(1,sp*.34);granny.y+=(p.y-granny.y)*Math.min(1,sp*.34)}}else if(Math.random()<.7){let v=[[1,0],[-1,0],[0,1],[0,-1]][rand(4)],nx=granny.x+v[0]*.5,ny=granny.y+v[1]*.5;if(!wall(nx,ny)){granny.x=nx;granny.y=ny;granny.a=Math.atan2(v[1],v[0])}}noise=Math.max(0,noise-dt*.24)}
 function catchPlayer(){if(dead||won)return;dead=true;shake=20;flash=1;$id("lsStatus").textContent="SHE CAUGHT YOU. Press R to try again.";window.sigeonRecordScore?.("lastsignal",Object.values(bag).filter(Boolean).length*1000+Math.max(0,1000-Math.floor(steps)));tone(72,.75)}
 function ray(rx,ry){let mx=Math.floor(player.x),my=Math.floor(player.y),ddx=Math.abs(1/(rx||.00001)),ddy=Math.abs(1/(ry||.00001)),sx=rx<0?-1:1,sy=ry<0?-1:1,sdx=(rx<0?player.x-mx:mx+1-player.x)*ddx,sdy=(ry<0?player.y-my:my+1-player.y)*ddy,side=0;for(let i=0;i<60;i++){if(sdx<sdy){sdx+=ddx;mx+=sx;side=0}else{sdy+=ddy;my+=sy;side=1}if(!map[my]||map[my][mx]!==0)break}return{d:Math.max(.001,side===0?sdx-ddx:sdy-ddy),side,mx,my}}
 function sprites(dx,dy,px,py){let all=[];items.forEach(i=>{if(!i.taken)all.push({...i,kind:"item"})});hides.forEach(i=>all.push({...i,kind:"hide"}));if(!won)all.push({...granny,kind:"enemy"});all.sort((a,b)=>Math.hypot(b.x-player.x,b.y-player.y)-Math.hypot(a.x-player.x,a.y-player.y));let det=px*dy-dx*py;for(let s of all){let ox=s.x-player.x,oy=s.y-player.y,tx=(dy*ox-dx*oy)/det,ty=(-py*ox+px*oy)/det;if(ty<=.15)continue;let sx=Math.floor(W/2*(1+tx/ty)),size=Math.min(H*1.7,Math.abs(H/ty)*(s.kind==="enemy"?1.25:s.kind==="hide"?1.15:.45)),top=H/2-size/2;g.save();g.beginPath();for(let col=Math.max(0,Math.floor(sx-size*.3));col<=Math.min(W-1,Math.ceil(sx+size*.3));col++)if(ty<(depths[col]||999))g.rect(col,0,1,H);g.clip();if(s.kind==="enemy"){let d=Math.hypot(ox,oy);g.save();g.globalAlpha=Math.min(1,Math.max(.15,1-d/13)+.1);g.shadowColor="#d00028";g.shadowBlur=22;g.fillStyle="#080609";g.beginPath();g.ellipse(sx,H/2-size*.12,size*.22,size*.4,0,0,Math.PI*2);g.fill();g.beginPath();g.ellipse(sx,H/2-size*.42,size*.2,size*.18,0,0,Math.PI*2);g.fill();g.shadowBlur=0;g.fillStyle="#ff203d";g.fillRect(sx-size*.105,H/2-size*.45,size*.055,size*.045);g.fillRect(sx+size*.05,H/2-size*.45,size*.055,size*.045);g.restore()}else if(s.kind==="hide"){g.fillStyle="#29211d";g.fillRect(sx-size*.25,top+size*.12,size*.5,size*.8);g.strokeStyle="#80654e";g.lineWidth=3;g.strokeRect(sx-size*.25,top+size*.12,size*.5,size*.8)}else{let col={key:"#e6c46c",fuse:"#78e7d3",cutters:"#db7777"}[s.type];g.save();g.shadowColor=col;g.shadowBlur=22;g.fillStyle=col;g.beginPath();g.arc(sx,H/2,size*.12,0,Math.PI*2);g.fill();g.strokeStyle=col;g.lineWidth=5;g.beginPath();g.moveTo(sx-size*.2,H/2+size*.12);g.lineTo(sx+size*.2,H/2+size*.12);g.stroke();g.restore()}}}
 function draw(){let c=g.createLinearGradient(0,0,0,H/2);c.addColorStop(0,"#050609");c.addColorStop(1,"#201d1b");g.fillStyle=c;g.fillRect(0,0,W,H/2);let fl=g.createLinearGradient(0,H/2,0,H);fl.addColorStop(0,"#302a25");fl.addColorStop(1,"#050506");g.fillStyle=fl;g.fillRect(0,H/2,W,H/2);let dx=Math.cos(player.a),dy=Math.sin(player.a),px=-dy*.66,py=dx*.66;
  for(let x=0;x<W;x++){let cam=2*x/W-1,r=ray(dx+px*cam,dy+py*cam),hh=Math.min(H*2,H/r.d),top=(H-hh)/2,shade=Math.max(.12,1-r.d/10)*(r.side?.72:1),v=(r.mx*13+r.my*7)%3;depths[x]=r.d;g.fillStyle=["#4b413b","#393437","#554a42"][v];g.fillRect(x,top,1,hh);g.fillStyle="rgba(0,0,0,"+(1-shade)+")";g.fillRect(x,top,1,hh)}
  sprites(dx,dy,px,py);if(light&&!hidden&&battery>0){let vg=g.createRadialGradient(W/2,H*.53,30,W/2,H*.53,Math.min(W,H)*.67);vg.addColorStop(0,"rgba(0,0,0,.03)");vg.addColorStop(.58,"rgba(0,0,0,.34)");vg.addColorStop(1,"rgba(0,0,0,.94)");g.fillStyle=vg;g.fillRect(0,0,W,H)}else{g.fillStyle="#000c";g.fillRect(0,0,W,H)}
  if(hidden){g.fillStyle="#020202ed";g.fillRect(0,0,W,H);g.fillStyle="#c1a28d";g.font="bold 17px monospace";g.textAlign="center";g.fillText("HOLD YOUR BREATH",W/2,H-42);g.textAlign="left"}if(flash>0){g.fillStyle="rgba(180,0,25,"+flash*.35+")";g.fillRect(0,0,W,H);flash=Math.max(0,flash-.025)}
  if(dead||won){g.fillStyle=dead?"#050207dc":"#020807e8";g.fillRect(0,0,W,H);g.textAlign="center";g.fillStyle=dead?"#ff334d":"#a8ffd0";g.font="bold 38px monospace";g.fillText(dead?"SHE FOUND YOU":"YOU ESCAPED",W/2,H/2);g.fillStyle="#eee";g.font="15px monospace";g.fillText(dead?"PRESS R TO TRY AGAIN":"THE FRONT DOOR SLAMS BEHIND YOU",W/2,H/2+30);g.textAlign="left"}
 }
 function frame(t){if(!last)last=t;let dt=Math.min(.045,(t-last)/1000);last=t;if(started&&!dead&&!won){let turn=(keys.arrowright?1:0)-(keys.arrowleft?1:0)+(touch.right?1:0)-(touch.left?1:0);player.a+=turn*dt*2.15;let f=(keys.w||keys.arrowup?1:0)-(keys.s||keys.arrowdown?1:0)+(touch.forward?1:0)-(touch.back?1:0),side=(keys.d?1:0)-(keys.a?1:0),moving=!!(f||side),run=moving&&keys.shift&&!keys.control&&!hidden,crouch=keys.control&&!hidden,speed=hidden?0:run?3.05:crouch?1.05:2.05;if(moving){let fx=Math.cos(player.a),fy=Math.sin(player.a),rx=-fy,ry=fx,mx=(fx*f+rx*side)*speed*dt,my=(fy*f+ry*side)*speed*dt;if(!wall(player.x+mx+Math.sign(mx)*.18,player.y))player.x+=mx;if(!wall(player.x,player.y+my+Math.sign(my)*.18))player.y+=my;steps+=dt*(run?7:4);noise=Math.max(noise,run?.95:crouch?.025:.19)}if(light&&!hidden){battery=Math.max(0,battery-dt*(run?3.5:2.1));if(!battery){light=false;$id("lsStatus").textContent="The flashlight died. Find another way."}}enemy(dt);if(!hidden&&Math.hypot(granny.x-player.x,granny.y-player.y)<.58)catchPlayer();hud()}draw();if(root.querySelector("#lsCanvas"))raf=requestAnimationFrame(frame)}
 function click(e){let b=e.target.closest("[data-ls]");if(!b)return;let a=b.dataset.ls;if(a==="begin"){started=true;$id("lsStart").classList.add("gone");last=0}else if(a==="light")toggleLight();else if(a==="hide"||a==="interact")interact();else if(a==="restart")reset();else if(["left","right","forward","back"].includes(a)){touch[a]=true;setTimeout(()=>touch[a]=false,180)}}
 function down(e){drag=true;lastX=e.clientX}function move(e){if(drag&&started){player.a+=(e.clientX-lastX)*.008;lastX=e.clientX}}function up(){drag=false}
 root.addEventListener("click",click);window.addEventListener("keydown",keydown);window.addEventListener("keyup",keyup);canvas.addEventListener("pointerdown",down);window.addEventListener("pointermove",move);window.addEventListener("pointerup",up);reset();raf=requestAnimationFrame(frame);
 clean=()=>{cancelAnimationFrame(raf);root.removeEventListener("click",click);window.removeEventListener("keydown",keydown);window.removeEventListener("keyup",keyup);canvas.removeEventListener("pointerdown",down);window.removeEventListener("pointermove",move);window.removeEventListener("pointerup",up);};
}
function echoes(){
 const root=$("#stage");root.innerHTML='<div class="original-game ocean-game"><div class="og-head"><div><small>ABYSSAL RESEARCH DIVISION</small><h2>ECHOES OF THE DEEP</h2><p>Silence is safety. Every sonar pulse reveals the ocean — and tells its predators where you are.</p></div><b id="echoScore">RELICS 0 / 5</b></div><canvas id="echoCanvas" width="820" height="470"></canvas><div class="og-hud"><span id="echoHull">HULL 100%</span><span id="echoNoise">NOISE LOW</span><span id="echoStatus">Find the five lost relics.</span></div><div class="og-controls"><button data-echo="ping">◎ SONAR PING · SPACE</button><button data-echo="restart">RESTART DIVE</button></div><p class="og-help">WASD / arrow keys to pilot · Space to ping · Touch the relics to collect them. Keep moving after a ping!</p></div>';
 const c=$("#echoCanvas"),g=c.getContext("2d"),hud=id=>root.querySelector("#"+id),keys={},W=820,H=470;
 let sub={x:105,y:235,hp:100,angle:0},relics=Array.from({length:5},(_,i)=>({x:210+i*125,y:95+(i*79)%285,got:false})),mines=Array.from({length:7},(_,i)=>({x:160+i*93,y:65+(i*113)%330,r:13})),predators=[{x:580,y:110,a:0},{x:710,y:340,a:2}],pulse=0,noise=0,seen=0,done=false,raf,last=0;
 function reset(){sub={x:105,y:235,hp:100,angle:0};relics.forEach((r,i)=>{r.x=210+i*125;r.y=95+(i*79)%285;r.got=false});predators=[{x:580,y:110,a:0},{x:710,y:340,a:2}];pulse=0;noise=0;seen=0;done=false;hud("echoStatus").textContent="Find the five lost relics."}
 function ping(){if(done)return;pulse=1;noise=1;hud("echoStatus").textContent="SONAR PING — something heard that."}
 function down(e){let k=e.key.toLowerCase();if([" ","arrowup","arrowdown","arrowleft","arrowright"].includes(k))e.preventDefault();keys[k]=true;if(k===" ")ping()}
 function up(e){keys[e.key.toLowerCase()]=false}
 function draw(t){g.fillStyle="#041b2b";g.fillRect(0,0,W,H);let grad=g.createLinearGradient(0,0,0,H);grad.addColorStop(0,"#0a3850");grad.addColorStop(1,"#03101e");g.fillStyle=grad;g.fillRect(0,0,W,H);
 for(let i=0;i<34;i++){let x=(i*71+t*.008*(i%3+1))%W,y=(i*137)%H;g.fillStyle="#a5efff55";g.beginPath();g.arc(x,y,1+(i%3),0,Math.PI*2);g.fill()}
 g.fillStyle="#163d48";for(let i=0;i<9;i++){let x=i*110-30;g.beginPath();g.moveTo(x,470);g.lineTo(x+35,380-(i%3)*20);g.lineTo(x+80,470);g.fill()}
 if(pulse>0){let radius=(1.15-pulse)*520;g.strokeStyle="rgba(111,239,255,"+Math.min(.8,pulse)+")";g.lineWidth=4;g.beginPath();g.arc(sub.x,sub.y,radius,0,Math.PI*2);g.stroke();g.strokeStyle="#b6f9ff55";g.lineWidth=1;g.beginPath();g.arc(sub.x,sub.y,radius*.82,0,Math.PI*2);g.stroke()}
 relics.forEach(r=>{if(r.got)return;let visible=pulse>0&&Math.hypot(r.x-sub.x,r.y-sub.y)<(1.15-pulse)*520+20;if(visible||seen>0){g.save();g.globalAlpha=visible?1:.25;g.shadowColor="#ffe58b";g.shadowBlur=22;g.fillStyle="#ffe58b";g.translate(r.x,r.y);g.rotate(t*.001);g.beginPath();g.moveTo(0,-12);g.lineTo(9,0);g.lineTo(0,12);g.lineTo(-9,0);g.closePath();g.fill();g.restore()}})
 mines.forEach(m=>{g.fillStyle="#ff5f68";g.shadowColor="#ff5360";g.shadowBlur=10;g.beginPath();g.arc(m.x,m.y,m.r,0,Math.PI*2);g.fill();g.shadowBlur=0;for(let a=0;a<8;a++){let q=a*Math.PI/4;g.strokeStyle="#ff9a9d";g.beginPath();g.moveTo(m.x+Math.cos(q)*m.r,m.y+Math.sin(q)*m.r);g.lineTo(m.x+Math.cos(q)*(m.r+7),m.y+Math.sin(q)*(m.r+7));g.stroke()}})
 predators.forEach(p=>{let vis=pulse>0&&Math.hypot(p.x-sub.x,p.y-sub.y)<(1.15-pulse)*520+35;if(vis||seen>0){g.save();g.globalAlpha=vis?1:.22;g.fillStyle="#ff596e";g.shadowColor="#ff334e";g.shadowBlur=22;g.beginPath();g.ellipse(p.x,p.y,25,12,p.a,0,Math.PI*2);g.fill();g.fillStyle="#fff";g.beginPath();g.arc(p.x+8,p.y-2,3,0,Math.PI*2);g.fill();g.restore()}})
 // submarine
 g.save();g.translate(sub.x,sub.y);g.rotate(sub.angle);g.shadowColor="#62e9ff";g.shadowBlur=16;g.fillStyle="#b5d7cf";g.beginPath();g.ellipse(0,0,31,13,0,0,Math.PI*2);g.fill();g.fillStyle="#3a8190";g.fillRect(-10,-20,17,9);g.fillStyle="#6af0ff";g.beginPath();g.arc(10,-1,5,0,Math.PI*2);g.fill();g.fillStyle="#f6ca74";g.beginPath();g.moveTo(-30,-4);g.lineTo(-46,0);g.lineTo(-30,4);g.fill();g.restore();
 g.fillStyle="#d8f8ff";g.font="12px monospace";g.fillText("ABYSS DEPTH · "+Math.floor(1800+sub.y*2)+" M",18,24)
 }
 function frame(t){if(!root.isConnected)return;let dt=Math.min(.04,(t-last)/1000||0);last=t;if(!done){let dx=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0),dy=(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0);let mag=Math.hypot(dx,dy)||1;sub.x=Math.max(28,Math.min(W-28,sub.x+dx/mag*175*dt));sub.y=Math.max(30,Math.min(H-30,sub.y+dy/mag*175*dt));if(dx||dy)sub.angle=Math.atan2(dy,dx);
 if(pulse>0){pulse=Math.max(0,pulse-dt*.72);seen=.4}else seen=Math.max(0,seen-dt);
 if(noise>0)noise=Math.max(0,noise-dt*.23);
 predators.forEach(p=>{let dx=sub.x-p.x,dy=sub.y-p.y,d=Math.hypot(dx,dy)||1;if(noise>.15){p.x+=dx/d*(38+noise*90)*dt;p.y+=dy/d*(38+noise*90)*dt}else{p.a+=dt*.6;p.x+=Math.cos(p.a)*10*dt;p.y+=Math.sin(p.a*1.3)*10*dt}if(d<35){sub.hp-=18*dt;hud("echoStatus").textContent="PREDATOR CONTACT — MOVE!"}});
 mines.forEach(m=>{if(Math.hypot(m.x-sub.x,m.y-sub.y)<29){sub.hp-=28*dt;hud("echoStatus").textContent="MINE FIELD — KEEP CLEAR"}});
 relics.forEach(r=>{if(!r.got&&Math.hypot(r.x-sub.x,r.y-sub.y)<28){r.got=true;hud("echoStatus").textContent="RELIC RECOVERED";hud("echoScore").textContent="RELICS "+relics.filter(x=>x.got).length+" / 5"}});
 hud("echoHull").textContent="HULL "+Math.max(0,Math.ceil(sub.hp))+"%";hud("echoNoise").textContent=noise>.4?"NOISE HIGH":noise>.1?"NOISE FADING":"NOISE LOW";
 if(relics.every(r=>r.got)){done=true, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();hud("echoStatus").textContent="DIVE COMPLETE — ALL FIVE RELICS RECOVERED!"}if(sub.hp<=0){done=true, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();hud("echoStatus").textContent="SUBMARINE LOST — RESTART THE DIVE"}}
 draw(t);raf=requestAnimationFrame(frame)}
 function click(e){let b=e.target.closest("[data-echo]");if(!b)return;if(b.dataset.echo==="ping")ping();else reset()}
 root.addEventListener("click",click);window.addEventListener("keydown",down);window.addEventListener("keyup",up);raf=requestAnimationFrame(frame);
 clean=()=>{cancelAnimationFrame(raf);root.removeEventListener("click",click);window.removeEventListener("keydown",down);window.removeEventListener("keyup",up);keys={}}
}
function chronoheist(){
 const root=$("#stage");root.innerHTML='<div class="original-game chrono-game"><div class="og-head"><div><small>THE PARADOX BUREAU</small><h2>CHRONO HEIST</h2><p>Steal the time core. Every step advances the guards. Rewind your own mistakes.</p></div><b id="chMoves">MOVES 0</b></div><div class="chrono-meta"><span id="chStatus">Find the core, then reach the exit.</span><span id="chRewinds">REWINDS 8</span></div><div id="chBoard" class="chrono-board"></div><div class="og-controls"><button data-ch="rewind">↶ REWIND · Z</button><button data-ch="reset">RESTART HEIST</button></div><p class="og-help">WASD / arrow keys to move · Z rewinds up to 8 moves. Guards move after each step. Grab the glowing core, then reach the green exit.</p></div>';
 const board=root.querySelector("#chBoard"),status=root.querySelector("#chStatus"),movesEl=root.querySelector("#chMoves"),rewEl=root.querySelector("#chRewinds");
 const map=["#########","#..#...E#","#..#.#..#","#....#..#","##.#....#","#...#.#.#","#S..#..C#","#########"],W=9,H=8;
 let player={x:1,y:6},guards=[{x:6,y:1,dir:1},{x:7,y:5,dir:-1}],core=false,moves=0,rewinds=8,history=[],done=false;
 function snapshot(){return JSON.stringify({player,guards,core,moves})}
 function restore(s){let d=JSON.parse(s);player=d.player;guards=d.guards;core=d.core;moves=d.moves}
 function tile(x,y){return map[y]?.[x]||"#"}
 function draw(){board.innerHTML=map.map((row,y)=>row.split("").map((ch,x)=>{let item=ch==="#"?"wall":ch==="E"?"exit":ch==="C"&&!core?"core":"";if(player.x===x&&player.y===y)item="player";else if(guards.some(g=>g.x===x&&g.y===y))item="guard";return '<div class="chrono-cell '+item+'">'+({wall:"",exit:"⇧",core:"◆",player:"◈",guard:"◉"}[item]||"")+'</div>'}).join("")).join("");movesEl.textContent="MOVES "+moves;rewEl.textContent="REWINDS "+rewinds;status.textContent=done?(core?"HEIST COMPLETE — YOU ESCAPED THE TIMELINE!":"CAUGHT BY SECURITY — RESTART"):(core?"CORE SECURED — REACH THE EXIT!":"Find the time core. Avoid the guards.")}
 function reset(){player={x:1,y:6};guards=[{x:6,y:1,dir:1},{x:7,y:5,dir:-1}];core=false;moves=0;rewinds=8;history=[];done=false;draw()}
 function step(dx,dy){if(done)return;let nx=player.x+dx,ny=player.y+dy;if(tile(nx,ny)==="#")return;history.push(snapshot());if(history.length>8)history.shift();player={x:nx,y:ny};moves++;if(tile(nx,ny)==="C")core=true;
 guards.forEach((g,i)=>{let tx=player.x-g.x,ty=player.y-g.y;if(Math.abs(tx)+Math.abs(ty)<=1){g.x+=Math.sign(tx);g.y+=Math.sign(ty)}else if(i===0){g.x+=g.dir;if(tile(g.x,g.y)==="#"){g.dir*=-1;g.x+=g.dir*2}}else{if(Math.abs(tx)>Math.abs(ty))g.x+=Math.sign(tx);else g.y+=Math.sign(ty);if(tile(g.x,g.y)==="#"){g.x-=Math.sign(tx);g.y-=Math.sign(ty)}}});
 if(guards.some(g=>g.x===player.x&&g.y===player.y))done=true, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();if(tile(nx,ny)==="E"&&core)done=true, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();draw()}
 function rewind(){if(!history.length||rewinds<=0||done)return;restore(history.pop());rewinds--;draw()}
 function key(e){let k=e.key.toLowerCase(),dirs={arrowup:[0,-1],w:[0,-1],arrowdown:[0,1],s:[0,1],arrowleft:[-1,0],a:[-1,0],arrowright:[1,0],d:[1,0]};if(dirs[k]){e.preventDefault();step(...dirs[k])}if(k==="z"){e.preventDefault();rewind()}}
 function click(e){let b=e.target.closest("[data-ch]");if(!b)return;if(b.dataset.ch==="rewind")rewind();else reset()}
 root.addEventListener("click",click);window.addEventListener("keydown",key);draw();clean=()=>{root.removeEventListener("click",click);window.removeEventListener("keydown",key)}
}
function alchemy(){
 const root=$("#stage");root.innerHTML='<div class="original-game alchemy-game"><div class="og-head"><div><small>THE ROYAL ALCHEMISTS GUILD</small><h2>ALCHEMY ATELIER</h2><p>Mix ingredients, discover reactions and complete the Grand Alchemist’s recipe book.</p></div><b id="alDiscoveries">0 / 6</b></div><div class="alchemy-lab"><div class="cauldron"><div class="cauldron-pot"><span id="alPotion">✧</span></div><b id="alResult">EMPTY CAULDRON</b><small id="alHint">Choose two ingredients to begin.</small></div><div class="alchemy-side"><h3>INGREDIENT DRAWERS</h3><div id="alIngredients" class="ingredient-grid"></div><div class="alchemy-slots"><span id="alSlot1">SLOT 1 · EMPTY</span><span id="alSlot2">SLOT 2 · EMPTY</span></div><button data-al="mix">⚗ MIX INGREDIENTS</button><button data-al="clear" class="og-muted">CLEAR CAULDRON</button></div></div><section class="recipe-book"><h3>FIELD JOURNAL</h3><div id="alBook"></div></section><p class="og-help">Choose two different ingredients and mix them. Discover all six recipes. The journal records every successful discovery.</p></div>';
 const ingredients=[["Moonwater","💧"],["Emberleaf","🍃"],["Star Salt","✦"],["Frost Bloom","❄"],["Ashroot","🌿"],["Sun Pearl","☀"]];
 const recipes=[{pair:[0,1],name:"Healing Tonic",icon:"🧪",hint:"A warm restorative brew."},{pair:[0,3],name:"Glacier Elixir",icon:"❄️",hint:"Cold enough to stop time."},{pair:[1,4],name:"Wildfire Draught",icon:"🔥",hint:"A volatile burst of energy."},{pair:[2,5],name:"Astral Prism",icon:"🔮",hint:"A lens into distant worlds."},{pair:[1,2],name:"Starlight Ink",icon:"✨",hint:"Ink that writes by itself."},{pair:[3,4],name:"Winterroot Serum",icon:"🌙",hint:"A quiet, protective mist."}];
 let chosen=[],found=[],attempts=0;const ing=root.querySelector("#alIngredients"),book=root.querySelector("#alBook");
 function render(){ing.innerHTML=ingredients.map((v,i)=>'<button data-ing="'+i+'" class="'+(chosen.includes(i)?"selected":"")+'" '+(chosen.includes(i)||chosen.length>=2?'disabled':'')+'><b>'+v[1]+'</b><span>'+v[0]+'</span></button>').join("");root.querySelector("#alSlot1").textContent="SLOT 1 · "+(chosen[0]===undefined?"EMPTY":ingredients[chosen[0]][0]);root.querySelector("#alSlot2").textContent="SLOT 2 · "+(chosen[1]===undefined?"EMPTY":ingredients[chosen[1]][0]);root.querySelector("#alDiscoveries").textContent=found.length+" / 6";book.innerHTML=recipes.map((r,i)=>'<div class="recipe-entry '+(found.includes(i)?"found":"")+'"><b>'+(found.includes(i)?r.icon+" "+r.name:"? ? ?")+'</b><small>'+(found.includes(i)?r.hint:"Undiscovered formula")+'</small></div>').join("")}
 function click(e){let b=e.target.closest("[data-ing],[data-al]");if(!b)return;if(b.dataset.ing!==undefined){chosen.push(+b.dataset.ing);render()}if(b.dataset.al==="clear"){chosen=[];root.querySelector("#alResult").textContent="EMPTY CAULDRON";root.querySelector("#alHint").textContent="Choose two ingredients to begin.";root.querySelector("#alPotion").textContent="✧";render()}if(b.dataset.al==="mix"){if(chosen.length!==2){root.querySelector("#alHint").textContent="Select exactly two ingredients.";return}attempts++;let idx=recipes.findIndex(r=>r.pair.every(n=>chosen.includes(n)));if(idx>=0&&!found.includes(idx)){found.push(idx);let r=recipes[idx];root.querySelector("#alPotion").textContent=r.icon;root.querySelector("#alResult").textContent=r.name.toUpperCase();root.querySelector("#alHint").textContent=r.hint+" NEW RECIPE DISCOVERED!";tone(760,.18,"sine")}else if(idx>=0){root.querySelector("#alHint").textContent="You already know this formula. Try another pair."}else{root.querySelector("#alPotion").textContent="💨";root.querySelector("#alResult").textContent="UNSTABLE REACTION";root.querySelector("#alHint").textContent="The mixture fizzles. Try a different combination."}chosen=[];render()}}
 root.addEventListener("click",click);render();clean=()=>root.removeEventListener("click",click)
}
function mecharena(){
 const root=$("#stage");root.innerHTML='<div class="original-game mech-game"><div class="og-head"><div><small>SCRAPYARD COMBAT LEAGUE</small><h2>MECH ARENA: SALVAGE</h2><p>Survive the waves. Strip parts from wrecks. Build a better war machine.</p></div><b id="maWave">WAVE 1</b></div><canvas id="maCanvas" width="820" height="480"></canvas><div class="og-hud"><span id="maHp">ARMOUR 100</span><span id="maScrap">SALVAGE 0</span><span id="maScore">KILLS 0</span></div><div class="og-controls"><button data-ma="repair">REPAIR · 8 SCRAP</button><button data-ma="rapid">RAPID CANNON · 12 SCRAP</button><button data-ma="restart">RESTART RUN</button></div><p class="og-help">WASD to move · Mouse to aim · Hold left click to fire. Defeat enemies and collect scrap. Every 5 kills starts a harder wave.</p></div>';
 const c=$("#maCanvas"),g=c.getContext("2d"),hud=id=>root.querySelector("#"+id),keys={},W=820,H=480;
 let mech={x:410,y:240,hp:100,angle:0},enemies=[],bullets=[],scraps=[],score=0,scrap=0,wave=1,rapid=0,fire=0,done=false,mouse={x:410,y:100,down:false},raf,last=0,spawn=0;
 function reset(){mech={x:410,y:240,hp:100,angle:0};enemies=[];bullets=[];scraps=[];score=0;scrap=0;wave=1;rapid=0;fire=0;done=false;spawn=0;hud("maWave").textContent="WAVE 1"}
 function spawnEnemy(){let side=Math.floor(Math.random()*4),x=side===0?0:side===1?W:Math.random()*W,y=side===2?0:side===3?H:Math.random()*H;enemies.push({x,y,hp:wave>=4?3:2,speed:45+wave*7,r:wave>=4?18:14})}
 function shoot(){if(fire>0||done)return;fire=rapid>0?.09:.22;let a=mech.angle;bullets.push({x:mech.x+Math.cos(a)*22,y:mech.y+Math.sin(a)*22,vx:Math.cos(a)*520,vy:Math.sin(a)*520,life:1.3})}
 function pointer(e){let rect=c.getBoundingClientRect();mouse.x=(e.clientX-rect.left)*W/rect.width;mouse.y=(e.clientY-rect.top)*H/rect.height;mech.angle=Math.atan2(mouse.y-mech.y,mouse.x-mech.x)}
 function down(e){keys[e.key.toLowerCase()]=true}function up(e){keys[e.key.toLowerCase()]=false}
 function draw(t){g.fillStyle="#141a20";g.fillRect(0,0,W,H);g.strokeStyle="#293943";g.lineWidth=1;for(let x=0;x<W;x+=40){g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke()}for(let y=0;y<H;y+=40){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}
 for(let i=0;i<16;i++){let x=(i*113)%W,y=(i*197)%H;g.fillStyle="#65737b";g.fillRect(x,y,22,10);g.fillStyle="#39464d";g.fillRect(x+4,y-5,13,5)}
 scraps.forEach(s=>{g.fillStyle="#ffc15d";g.shadowColor="#ffc15d";g.shadowBlur=12;g.beginPath();g.arc(s.x,s.y,6,0,Math.PI*2);g.fill();g.shadowBlur=0});
 enemies.forEach(e=>{g.save();g.translate(e.x,e.y);g.fillStyle="#c45c45";g.shadowColor="#fa674c";g.shadowBlur=12;g.fillRect(-e.r,-e.r,e.r*2,e.r*2);g.fillStyle="#f5c7a2";g.fillRect(-e.r/2,-4,5,5);g.fillRect(e.r/2-5,-4,5,5);g.strokeStyle="#402c2c";g.lineWidth=4;g.strokeRect(-e.r,-e.r,e.r*2,e.r*2);g.restore()});
 bullets.forEach(b=>{g.fillStyle="#ffe39a";g.shadowColor="#ffb74b";g.shadowBlur=12;g.beginPath();g.arc(b.x,b.y,4,0,Math.PI*2);g.fill();g.shadowBlur=0});
 g.save();g.translate(mech.x,mech.y);g.rotate(mech.angle);g.fillStyle="#7b9b9c";g.strokeStyle="#d1e4d7";g.lineWidth=3;g.fillRect(-18,-16,36,32);g.strokeRect(-18,-16,36,32);g.fillStyle="#354d58";g.fillRect(0,-6,32,12);g.fillStyle="#ffc66d";g.beginPath();g.arc(0,0,7,0,Math.PI*2);g.fill();g.restore();
 if(done){g.fillStyle="#071018bb";g.fillRect(0,0,W,H);g.fillStyle="#fff";g.textAlign="center";g.font="bold 38px sans-serif";g.fillText("MECH DESTROYED",W/2,H/2);g.font="16px sans-serif";g.fillText("Scrap collected: "+scrap+" · Press restart",W/2,H/2+32);g.textAlign="left"}}
 function frame(t){if(!root.isConnected)return;let dt=Math.min(.035,(t-last)/1000||0);last=t;if(!done){let dx=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0),dy=(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0),m=Math.hypot(dx,dy)||1;mech.x=Math.max(20,Math.min(W-20,mech.x+dx/m*190*dt));mech.y=Math.max(20,Math.min(H-20,mech.y+dy/m*190*dt));fire=Math.max(0,fire-dt);rapid=Math.max(0,rapid-dt);spawn-=dt;if(spawn<=0&&enemies.length<Math.min(4+wave,14)){spawn=Math.max(.35,1.4-wave*.07);spawnEnemy()}if(mouse.down)shoot();
 enemies.forEach(e=>{let dx=mech.x-e.x,dy=mech.y-e.y,d=Math.hypot(dx,dy)||1;e.x+=dx/d*e.speed*dt;e.y+=dy/d*e.speed*dt;if(d<29){mech.hp-=17*dt}});
 bullets.forEach(b=>{b.x+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt;enemies.forEach(e=>{if(!b.hit&&Math.hypot(b.x-e.x,b.y-e.y)<e.r+5){e.hp--;b.hit=true;if(e.hp<=0){scraps.push({x:e.x,y:e.y});score++;if(score%5===0)wave++;}}})});bullets=bullets.filter(b=>b.life>0&&!b.hit);enemies=enemies.filter(e=>e.hp>0);scraps.forEach(s=>{if(Math.hypot(s.x-mech.x,s.y-mech.y)<25){scrap+=1;s.got=true}});scraps=scraps.filter(s=>!s.got);if(mech.hp<=0){mech.hp=0;done=true}
 hud("maHp").textContent="ARMOUR "+Math.ceil(mech.hp);hud("maScrap").textContent="SALVAGE "+scrap;hud("maScore").textContent="KILLS "+score;hud("maWave").textContent="WAVE "+wave}
 draw(t);raf=requestAnimationFrame(frame)}
 function click(e){let b=e.target.closest("[data-ma]");if(!b)return;if(b.dataset.ma==="restart")reset();if(b.dataset.ma==="repair"&&scrap>=8&&mech.hp<100){scrap-=8;mech.hp=Math.min(100,mech.hp+35)}if(b.dataset.ma==="rapid"&&scrap>=12){scrap-=12;rapid=12}}
 function downPointer(e){mouse.down=true;pointer(e)}function upPointer(){mouse.down=false}
 c.addEventListener("pointermove",pointer);c.addEventListener("pointerdown",downPointer);window.addEventListener("pointerup",upPointer);window.addEventListener("keydown",down);window.addEventListener("keyup",up);root.addEventListener("click",click);reset();raf=requestAnimationFrame(frame);
 clean=()=>{cancelAnimationFrame(raf);c.removeEventListener("pointermove",pointer);c.removeEventListener("pointerdown",downPointer);window.removeEventListener("pointerup",upPointer);window.removeEventListener("keydown",down);window.removeEventListener("keyup",up);root.removeEventListener("click",click);keys={}}
}

function drift(){
menu("DRIFT CIRCUIT","A full three-lap arcade race. Pass rivals, collect nitro and avoid road hazards. ← → / A D to steer, SPACE to boost.","START RACE",()=>{
const c=canvas(600,360),g=c.getContext("2d");let x=300,score=0,lap=1,progress=0,boost=100,hp=3,items=[],keys={},raf,alive=true,last=0,spawn=0,shake=0,invuln=0,flash=0;
$("#stage").insertAdjacentHTML("beforeend",'<div class="extra-hud"><span>LAP<b id="drLap">1 / 3</b></span><span>CHECKPOINTS<b id="drScore">0</b></span><span>NITRO<b id="drBoost">100%</b></span><span>CAR<b id="drHp">♥♥♥</b></span></div>');
function kd(e){keys[e.key.toLowerCase()]=true;if(e.key.startsWith("Arrow")||e.code==="Space")e.preventDefault()}function ku(e){keys[e.key.toLowerCase()]=false}
window.addEventListener("keydown",kd);window.addEventListener("keyup",ku);
function end(win){alive=false, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();g.fillStyle="#07111ddd";g.fillRect(0,0,600,360);g.textAlign="center";g.fillStyle=win?"#8ef0c2":"#ff8b8b";g.font="bold 34px sans-serif";g.fillText(win?"🏆 RACE COMPLETE!":"WRECKED!",300,155);g.fillStyle="white";g.font="bold 20px sans-serif";g.fillText("SCORE "+score+" · LAP "+Math.min(lap,3)+"/3",300,195);g.font="15px sans-serif";g.fillText(win?"PERFECT DRIVE. RUN IT BACK.":"REPAIR YOUR RIDE AND TRY AGAIN.",300,228)}
function frame(t){if(!alive)return;let dt=Math.min(.035,(t-last)/1000||0);last=t;let boosting=(keys[" "]||keys.shift)&&boost>0;if(boosting)boost=Math.max(0,boost-34*dt);else boost=Math.min(100,boost+13*dt);let speed=boosting?1.55:1;progress+=dt*speed*100;shake=Math.max(0,shake-dt*18);invuln=Math.max(0,invuln-dt);flash=Math.max(0,flash-dt);
if(keys.arrowleft||keys.a)x-=300*dt;if(keys.arrowright||keys.d)x+=300*dt;x=Math.max(155,Math.min(445,x));
spawn+=dt;if(spawn>Math.max(.38,.85-progress/8000)){spawn=0;let roll=Math.random();items.push({x:roll<.22?155+Math.random()*290:165+Math.floor(Math.random()*5)*65,y:-40,type:roll<.22?"hazard":roll<.72?"rival":"nitro",speed:160+Math.random()*100})}
items.forEach(o=>o.y+=(o.speed+(boosting?70:0))*dt);items=items.filter(o=>o.y<410);
for(const o of items){if(!o.hit&&o.y>270&&o.y<335&&Math.abs(o.x-x)<31){o.hit=true;if(o.type==="hazard"){if(invuln<=0){hp--;invuln=1.3;shake=9;flash=.25;if(hp<=0){end(false);return}}}else if(o.type==="rival"){score+=100;o.y=500;tone(880,.08)}else{boost=Math.min(100,boost+38);score+=40;o.y=500;tone(660,.08)}}}
if(progress>=900){progress-=900;lap++;if(lap>3){end(true);return}score+=250;tone(990,.15)}
g.save();if(shake)g.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);
g.fillStyle="#174a39";g.fillRect(0,0,600,360);g.fillStyle="#273746";g.fillRect(125,0,350,360);
g.fillStyle="#334a5a";g.fillRect(137,0,326,360);
g.strokeStyle="#f1e7c2";g.lineWidth=5;g.setLineDash([26,23]);g.lineDashOffset=-(progress*1.6)%49;g.beginPath();g.moveTo(300,0);g.lineTo(300,360);g.stroke();g.setLineDash([]);
g.fillStyle="#f5e8c5";g.fillRect(137,0,5,360);g.fillRect(458,0,5,360);
items.forEach(o=>{g.font=o.type==="rival"?"30px sans-serif":"25px sans-serif";g.textAlign="center";g.fillText(o.type==="hazard"?"🚧":o.type==="rival"?"🏎️":"⚡",o.x,o.y)});
if(boosting){g.fillStyle="#72dcff55";g.fillRect(x-19,322,38,38);g.fillStyle="#b9f1ff";g.fillRect(x-4,330,8,24)}
if(invuln<=0||Math.floor(invuln*12)%2===0){g.fillStyle="#54dfff";g.beginPath();g.moveTo(x,276);g.lineTo(x-17,316);g.lineTo(x-12,337);g.lineTo(x+12,337);g.lineTo(x+17,316);g.closePath();g.fill();g.fillStyle="#eafaff";g.fillRect(x-7,294,14,12)}
g.restore();g.textAlign="left";g.fillStyle="white";g.font="bold 17px sans-serif";g.fillText("SCORE "+score,17,26);g.fillText("DISTANCE "+Math.floor((lap-1)*900+progress)+"m",17,50);
$("#drLap").textContent=lap+" / 3";$("#drScore").textContent=score;$("#drBoost").textContent=Math.round(boost)+"%";$("#drHp").textContent="♥".repeat(hp)+"♡".repeat(3-hp);
raf=requestAnimationFrame(frame)}
raf=requestAnimationFrame(frame);clean=()=>{alive=false, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();cancelAnimationFrame(raf);window.removeEventListener("keydown",kd);window.removeEventListener("keyup",ku)};
});
}
function platform(){
menu("SKYBOUND","A scrolling platform adventure with three stages, moving platforms, gems, checkpoints and enemies. Move: A/D or arrows · Jump: SPACE/W.","START ADVENTURE",()=>{
const c=canvas(600,360),g=c.getContext("2d");let level=0,score=0,lives=3,cam=0,keys={},raf,alive=true,last=0,won=false,flash=0;
let p={x:45,y:240,vx:0,vy:0,on:false,inv:0};
const stages=[
{length:1800,plats:[[0,310,180],[220,270,115],[390,220,110],[570,265,120],[760,205,125],[950,255,110],[1130,190,130],[1360,245,130],[1580,290,220]],gems:[[270,235],[435,185],[625,230],[815,170],[1005,220],[1190,155],[1430,210],[1660,255]],enemies:[[510,242],[1050,227],[1490,217]],checkpoint:950},
{length:1950,plats:[[0,310,140],[180,255,100],[340,205,95],[500,250,100],[680,180,100],[850,230,110],[1040,165,100],[1220,220,110],[1420,160,100],[1600,230,100],[1780,285,220]],gems:[[220,220],[380,170],[545,215],[725,145],[900,195],[1080,130],[1260,185],[1460,125],[1640,195],[1840,250]],enemies:[[600,222],[970,202],[1510,132]],checkpoint:1040},
{length:2100,plats:[[0,310,130],[170,250,90],[320,190,90],[470,245,90],[620,175,95],[780,225,95],[940,155,95],[1100,215,95],[1260,145,95],[1420,205,95],[1580,140,95],[1740,220,100],[1910,285,230]],gems:[[205,215],[355,155],[510,210],[665,140],[825,190],[985,120],[1145,180],[1305,110],[1465,170],[1625,105],[1790,185],[2000,250]],enemies:[[560,217],[900,127],[1370,177],[1790,192]],checkpoint:1100}
];
let world;
function load(n){level=n;world=stages[level];cam=0;p={x:45,y:240,vx:0,vy:0,on:false,inv:1.2};world.gems=world.gems.map(([x,y])=>({x,y,got:false}));world.enemies=world.enemies.map(([x,y])=>({x,y,base:y,startX:x,dir:1,alive:true}));}
function kd(e){keys[e.key.toLowerCase()]=true;if(e.code==="Space"||e.key.startsWith("Arrow"))e.preventDefault()}function ku(e){keys[e.key.toLowerCase()]=false}
window.addEventListener("keydown",kd);window.addEventListener("keyup",ku);
function finish(){alive=false, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();g.fillStyle="#081323dd";g.fillRect(0,0,600,360);g.textAlign="center";g.fillStyle="#9af4cb";g.font="bold 32px sans-serif";g.fillText("SKYBOUND COMPLETE!",300,145);g.fillStyle="white";g.font="bold 20px sans-serif";g.fillText("GEMS "+score+" · ALL 3 STAGES CLEARED",300,190);g.font="15px sans-serif";g.fillText("YOU MADE IT TO THE SUMMIT.",300,225)}
function frame(t){if(!alive)return;let dt=Math.min(.033,(t-last)/1000||.016);last=t;p.inv=Math.max(0,p.inv-dt);flash=Math.max(0,flash-dt);
let dir=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0);p.vx=dir*230;p.x+=p.vx*dt;if((keys[" "]||keys.w||keys.arrowup)&&p.on){p.vy=-490;p.on=false;tone(520,.06)}
let oldY=p.y;p.vy=Math.min(650,p.vy+1250*dt);p.y+=p.vy*dt;p.on=false;
for(const q of world.plats){let [px,py,pw]=q;if(p.vy>=0&&p.x+19>px&&p.x+3<px+pw&&oldY+27<=py&&p.y+27>=py){p.y=py-27;p.vy=0;p.on=true}}
for(const gem of world.gems)if(!gem.got&&Math.hypot(p.x+10-gem.x,p.y+12-gem.y)<24){gem.got=true;score+=1;tone(900,.06)}
for(const e of world.enemies){if(!e.alive)continue;e.x+=e.dir*75*dt;if(Math.abs(e.x-e.startX)>60)e.dir*=-1;if(Math.hypot(p.x+10-e.x,p.y+14-e.y)<25){if(p.vy>80&&p.y+27<e.y+20){e.alive=false, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();p.vy=-300;score+=2}else if(p.inv<=0){lives--;p.inv=1.4;p.vy=-220;if(lives<=0){alive=false, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();break}}}}
if(p.y>410){lives--;p.x=Math.max(cam+30,world.checkpoint-80);p.y=130;p.vy=0;p.inv=1.5;if(lives<=0){alive=false}}
if(p.x>world.length-65){if(level===2){finish();return}else{score+=5;load(level+1)}}
cam=Math.max(0,Math.min(world.length-600,p.x-210));
g.fillStyle="#0d1e36";g.fillRect(0,0,600,360);for(let i=0;i<55;i++){g.fillStyle="#ffffff55";g.fillRect((i*97-cam*.25)%650,(i*47)%250,2,2)}
g.fillStyle="#193c51";g.fillRect(0,320,600,40);
world.plats.forEach(([px,py,pw])=>{let sx=px-cam;if(sx+pw<0||sx>600)return;g.fillStyle="#287c79";g.fillRect(sx,py,pw,14);g.fillStyle="#8ce5c5";g.fillRect(sx,py,pw,4)});
world.gems.forEach(o=>{if(o.got)return;g.fillStyle="#ffe28b";g.beginPath();g.moveTo(o.x-cam,o.y-10);g.lineTo(o.x-cam+9,o.y);g.lineTo(o.x-cam,o.y+10);g.lineTo(o.x-cam-9,o.y);g.closePath();g.fill()});
world.enemies.forEach(e=>{if(e.alive){g.fillStyle="#ff758d";g.beginPath();g.arc(e.x-cam,e.y,13,0,7);g.fill();g.fillStyle="#17243a";g.fillRect(e.x-cam-5,e.y-3,3,3);g.fillRect(e.x-cam+3,e.y-3,3,3)}});
g.fillStyle=p.inv>0&&Math.floor(p.inv*12)%2===0?"#ffffff":"#ffbd70";g.fillRect(p.x-cam,p.y,20,27);g.fillStyle="#fff";g.fillRect(p.x-cam+12,p.y+6,4,4);
g.fillStyle="white";g.font="bold 16px sans-serif";g.fillText("STAGE "+(level+1)+"/3  ·  GEMS "+score+"  ·  LIVES "+"♥".repeat(lives),16,25);
if(!alive){g.fillStyle="#07111ddd";g.fillRect(0,0,600,360);g.textAlign="center";g.fillStyle="#ff9aa8";g.font="bold 32px sans-serif";g.fillText("ADVENTURE OVER",300,165);g.fillStyle="white";g.font="18px sans-serif";g.fillText("GEMS COLLECTED: "+score,300,202);g.textAlign="left";return}
raf=requestAnimationFrame(frame)}
load(0);raf=requestAnimationFrame(frame);clean=()=>{alive=false, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();cancelAnimationFrame(raf);window.removeEventListener("keydown",kd);window.removeEventListener("keyup",ku)};
});
}
function towerdef(){
menu("LAST STAND TD: FRONTIER WAR","A full tower-defence campaign. Build four tower classes, upgrade and sell them, trigger tactical abilities and survive 12 increasingly brutal waves. Choose a tower, then click a build pad.","DEPLOY DEFENCES",()=>{
const c=canvas(720,420),g=c.getContext("2d");
let towers=[],enemies=[],shots=[],effects=[],gold=260,lives=25,kills=0,wave=1,spawned=0,spawnTimer=0,between=0,raf,alive=true,last=0,selected=-1,build="rapid",freezeUntil=0,bombReady=true,bombCooldown=0,score=0,bossSpawned=false;
const pads=[{x:145,y:95},{x:245,y:300},{x:335,y:105},{x:435,y:300},{x:525,y:105},{x:615,y:300},{x:190,y:205},{x:390,y:205},{x:570,y:205},{x:285,y:365},{x:500,y:365}];
const path=[{x:-18,y:205},{x:105,y:205},{x:105,y:45},{x:310,y:45},{x:310,y:350},{x:500,y:350},{x:500,y:145},{x:740,y:145}];
const specs={
rapid:{name:"Rapid",cost:55,damage:1,range:145,rate:.27,color:"#64d8f4",desc:"Fast fire · reliable"},
sniper:{name:"Sniper",cost:90,damage:5,range:265,rate:1.25,color:"#ffe08a",desc:"Long range · heavy hit"},
splash:{name:"Cannon",cost:125,damage:3,range:155,rate:1.05,color:"#ff9a76",desc:"Explosive area damage"},
frost:{name:"Frost",cost:100,damage:0,range:135,rate:.8,color:"#a6baff",desc:"Slows enemy groups"}
};
const fmt=n=>Math.floor(n).toLocaleString();
function makeEnemy(){
let type="grunt",hp=3+wave*1.25,speed=47+wave*1.5,reward=12+wave;
if(wave%5===0&&spawned===0){type="boss";hp=95+wave*22;speed=24+wave*.5;reward=110+wave*5;bossSpawned=true}
else if(wave>=3&&Math.random()<.25){type="runner";hp=2+wave*.65;speed=100+wave*2;reward=17+wave}
else if(wave>=2&&Math.random()<.24){type="tank";hp=12+wave*3.2;speed=25+wave*.7;reward=25+wave*2}
enemies.push({x:-18,y:205,hp,max:hp,speed,reward,type,route:0,slow:0,dead:false});
}
function targetFor(t){return enemies.filter(e=>e.hp>0&&Math.hypot(e.x-t.x,e.y-t.y)<t.range).sort((a,b)=>b.route-a.route||b.x-a.x)[0]}
function hit(e,damage){if(!e||e.hp<=0)return;e.hp-=damage;if(e.hp<=0){gold+=e.reward;kills++;score+=e.reward;effects.push({x:e.x,y:e.y,r:8,life:.35,color:"#ffd889"})}}
function draw(){
g.fillStyle="#101e2b";g.fillRect(0,0,720,420);
g.fillStyle="#173c35";for(let y=0;y<420;y+=28)for(let x=0;x<720;x+=28){g.fillStyle=((x+y)/28)%2?"#194236":"#1c493b";g.fillRect(x,y,27,27)}
g.strokeStyle="#735d48";g.lineWidth=52;g.lineCap="round";g.lineJoin="round";g.beginPath();path.forEach((p,i)=>i?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y));g.stroke();
g.strokeStyle="#b49b72";g.lineWidth=2;g.setLineDash([12,13]);g.stroke();g.setLineDash([]);
g.fillStyle="#9f4f55";g.fillRect(660,119,60,52);g.fillStyle="#ffe6cb";g.font="bold 12px sans-serif";g.fillText("BASE",672,149);
pads.forEach((p,i)=>{const t=towers.find(z=>z.pad===i);g.fillStyle=t?"#253b55":"#264f53";g.beginPath();g.arc(p.x,p.y,22,0,Math.PI*2);g.fill();g.strokeStyle=selected===i?"#fff0a0":"#648d91";g.lineWidth=selected===i?4:2;g.stroke();if(t){g.fillStyle=specs[t.type].color;g.beginPath();g.arc(p.x,p.y,10,0,Math.PI*2);g.fill();g.strokeStyle=specs[t.type].color;g.lineWidth=2;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x+Math.cos(t.angle)*15,p.y+Math.sin(t.angle)*15);g.stroke();g.fillStyle="#fff";g.font="10px sans-serif";g.textAlign="center";g.fillText("L"+t.level,p.x,p.y+34)}else{g.fillStyle="#c1d9d2";g.font="bold 20px sans-serif";g.textAlign="center";g.fillText("+",p.x,p.y+7)}});
enemies.forEach(e=>{g.fillStyle=e.type==="boss"?"#c17bff":e.type==="tank"?"#ed965e":e.type==="runner"?"#ffe17d":"#f0788a";g.beginPath();g.arc(e.x,e.y,e.type==="boss"?17:e.type==="tank"?13:10,0,Math.PI*2);g.fill();g.fillStyle="#182334";g.fillRect(e.x-14,e.y-(e.type==="boss"?26:19),28,4);g.fillStyle="#8ff0b6";g.fillRect(e.x-14,e.y-(e.type==="boss"?26:19),28*Math.max(0,e.hp/e.max),4);if(e.type==="boss"){g.fillStyle="white";g.font="bold 9px sans-serif";g.textAlign="center";g.fillText("BOSS",e.x,e.y+3)}});
shots.forEach(s=>{g.fillStyle=s.color;g.beginPath();g.arc(s.x,s.y,s.radius||4,0,Math.PI*2);g.fill()});
effects.forEach(e=>{g.globalAlpha=Math.max(0,e.life/.35);g.strokeStyle=e.color;g.lineWidth=3;g.beginPath();g.arc(e.x,e.y,e.r,0,Math.PI*2);g.stroke();g.globalAlpha=1});
if(Date.now()<freezeUntil){g.fillStyle="#a6caff22";g.fillRect(0,0,720,420)}
g.textAlign="left";g.fillStyle="white";g.font="bold 16px sans-serif";g.fillText("GOLD "+fmt(gold)+"   BASE "+lives+"   WAVE "+wave+"/12   KILLS "+kills,14,22);
g.font="12px sans-serif";g.fillStyle="#c7d9e7";g.fillText("SCORE "+fmt(score)+"  ·  "+(spawned<8+wave*2?"ENEMIES INCOMING":"WAVE CLEARING"),14,41);
}
function ui(){
const panel='<div class="extra-hud" style="display:flex;flex-wrap:wrap;gap:7px;justify-content:center;margin-top:10px">'+Object.entries(specs).map(([id,t])=>'<button class="extra-action" data-build="'+id+'" style="border-color:'+(build===id?t.color:"#466477")+'">'+t.name+' · '+t.cost+'G</button>').join("")+'<button class="extra-action" id="tdUpgrade">UPGRADE SELECTED</button><button class="extra-action" id="tdSell">SELL SELECTED</button><button class="extra-action" id="tdFreeze">FREEZE FIELD · 90G</button><button class="extra-action" id="tdBomb">ORBITAL STRIKE · 140G</button></div><p id="tdInfo" style="color:#b9d1e1;text-align:center;font-size:13px;margin:8px 0">Select a tower type, then click an empty pad. Select a built tower to upgrade or sell it.</p>';
$("#stage").insertAdjacentHTML("beforeend",panel);
$("#stage").querySelectorAll("[data-build]").forEach(b=>b.onclick=()=>{build=b.dataset.build;uiRefresh()});
$("#tdUpgrade").onclick=()=>{let t=towers.find(z=>z.pad===selected);if(t&&t.level<5&&gold>=t.upCost){gold-=t.upCost;t.level++;t.damage=t.type==="frost"?0:t.damage+(t.type==="sniper"?3:t.type==="splash"?2:1);t.range+=t.type==="sniper"?22:12;t.rate=Math.max(.16,t.rate*.88);t.upCost=Math.floor(t.upCost*1.65);uiRefresh()}};
$("#tdSell").onclick=()=>{let i=towers.findIndex(z=>z.pad===selected);if(i>=0){gold+=Math.floor(towers[i].spent*.65);towers.splice(i,1);selected=-1;uiRefresh()}};
$("#tdFreeze").onclick=()=>{if(gold>=90&&Date.now()>freezeUntil){gold-=90;freezeUntil=Date.now()+4500;effects.push({x:360,y:205,r:180,life:.35,color:"#a6caff"});uiRefresh()}};
$("#tdBomb").onclick=()=>{if(gold>=140&&bombCooldown<=0){gold-=140;bombCooldown=18;enemies.slice().forEach(e=>hit(e,e.type==="boss"?30:999));effects.push({x:360,y:205,r:260,life:.35,color:"#ffb26d"});uiRefresh()}};
}
function uiRefresh(){const inf=$("#tdInfo");if(inf){let t=towers.find(z=>z.pad===selected);inf.textContent=t?specs[t.type].name+" tower · Level "+t.level+"/5 · Damage "+(t.type==="frost"?"slow":t.damage)+" · Range "+Math.round(t.range)+" · Upgrade "+t.upCost+"G":"Build "+specs[build].name+" towers, or select an existing tower.";}}
function frame(t){
if(!alive)return;let dt=Math.min(.04,(t-last)/1000||0);last=t;
if(spawned<8+wave*2){spawnTimer+=dt;if(spawnTimer>.68){spawnTimer=0;makeEnemy();spawned++}}
else if(enemies.length===0){between+=dt;if(between>2.5){if(wave>=12){alive=false, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();draw();g.fillStyle="#07111ddd";g.fillRect(0,0,720,420);g.textAlign="center";g.fillStyle="#a1f3c6";g.font="bold 36px sans-serif";g.fillText("FRONTIER SAVED!",360,185);g.fillStyle="white";g.font="18px sans-serif";g.fillText("12 WAVES · "+kills+" KILLS · SCORE "+fmt(score),360,220);return}wave++;spawned=0;between=0;bossSpawned=false;gold+=45+wave*8;}}
enemies.forEach(e=>{if(e.hp<=0)return;if(Date.now()<freezeUntil){e.slow=.45}else e.slow=Math.max(0,e.slow-dt);let target=path[Math.min(e.route+1,path.length-1)],dx=target.x-e.x,dy=target.y-e.y,d=Math.hypot(dx,dy);if(d<4){e.route++;if(e.route>=path.length-1){e.hp=0;lives--}}else{let slow=Date.now()<freezeUntil?.12:e.slow>0?.48:1;e.x+=dx/d*e.speed*slow*dt;e.y+=dy/d*e.speed*slow*dt}});
towers.forEach(t=>{t.cool-=dt;if(t.cool<=0){let e=targetFor(t);if(e){t.angle=Math.atan2(e.y-t.y,e.x-t.x);let sp=specs[t.type];shots.push({x:t.x,y:t.y,target:e,damage:t.damage,type:t.type,color:sp.color,speed:t.type==="sniper"?520:t.type==="rapid"?430:300,radius:t.type==="splash"?6:4});t.cool=t.rate}}});
shots.forEach(s=>{let e=s.target;if(!e||e.hp<=0){s.dead=true, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();return}let dx=e.x-s.x,dy=e.y-s.y,d=Math.hypot(dx,dy);if(d<9){s.dead=true, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();if(s.type==="frost"){e.slow=2.2;effects.push({x:e.x,y:e.y,r:18,life:.35,color:"#a6caff"})}else if(s.type==="splash"){enemies.forEach(o=>{if(Math.hypot(o.x-e.x,o.y-e.y)<55)hit(o,s.damage)});effects.push({x:e.x,y:e.y,r:55,life:.35,color:"#ffb26d"})}else hit(e,s.damage)}else{s.x+=dx/d*s.speed*dt;s.y+=dy/d*s.speed*dt}});
shots=shots.filter(s=>!s.dead);enemies=enemies.filter(e=>e.hp>0);effects.forEach(e=>{e.life-=dt;e.r+=180*dt});effects=effects.filter(e=>e.life>0);bombCooldown=Math.max(0,bombCooldown-dt);
draw();if(lives<=0){alive=false, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();g.fillStyle="#07111ddd";g.fillRect(0,0,720,420);g.textAlign="center";g.fillStyle="#ff9aa8";g.font="bold 36px sans-serif";g.fillText("THE FRONTIER FELL",360,185);g.fillStyle="white";g.font="18px sans-serif";g.fillText("REACHED WAVE "+wave+" · "+kills+" KILLS · SCORE "+fmt(score),360,220);return}
raf=requestAnimationFrame(frame)}
function click(e){let r=c.getBoundingClientRect(),x=(e.clientX-r.left)*720/r.width,y=(e.clientY-r.top)*420/r.height,i=pads.findIndex(p=>Math.hypot(x-p.x,y-p.y)<25);if(i<0)return;selected=i;let tower=towers.find(z=>z.pad===i);if(!tower){let spec=specs[build];if(gold>=spec.cost){gold-=spec.cost;towers.push({x:pads[i].x,y:pads[i].y,pad:i,type:build,level:1,damage:spec.damage,range:spec.range,rate:spec.rate,cool:0,angle:-Math.PI/2,upCost:Math.floor(spec.cost*.8),spent:spec.cost})}}uiRefresh()}
c.addEventListener("click",click);ui();uiRefresh();draw();raf=requestAnimationFrame(frame);
clean=()=>{alive=false, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();cancelAnimationFrame(raf);c.removeEventListener("click",click)};
});
}
function dungeon(){
menu("DUNGEON QUEST","Explore 3 dangerous floors. Find each key, grab potions, avoid monsters and escape. WASD / arrow keys to move.","ENTER DUNGEON",()=>{
const c=canvas(600,360),g=c.getContext("2d"),T=28;
const maps=[
["####################","#P....#.....M......#","#.##..#..####.###...#","#.....#......#.....E","#.####.#####.#.###..#","#....K......#.......#","###.####.##..####.#..#","#........M..........#","####################"],
["####################","#P..#......#.......E#","#.#.#.####.#.#####...#","#.#...M....#.....#...#","#.#####.####.###.#...#","#.....#......#...#...#","###.#.#.######.###...#","#...K...M............#","####################"],
["####################","#P.....#.....#......#","#.###..#.###.#.####..#","#...#..#...#.#....#..#","###.#.###..#.##.#.#..#","#...#...M..#....#...E#","#.#####.#######.##...#","#......K.............#","####################"]
];
let floor=0,grid,player={x:1,y:1},monsters=[],key=false,hp=3,steps=0,score=0,alive=true,inv=0;
function load(n){floor=n;grid=maps[n].map(r=>r.split(""));player={x:1,y:1};key=false;monsters=[];grid.forEach((row,y)=>row.forEach((v,x)=>{if(v==="M"){monsters.push({x,y,alert:false});grid[y][x]="."}}))}
function draw(){g.fillStyle="#0b1422";g.fillRect(0,0,600,360);grid.forEach((row,y)=>row.forEach((v,x)=>{let px=x*T+18,py=y*T+12;g.fillStyle=v==="#"?"#53647b":"#1a2a3d";g.fillRect(px,py,T-2,T-2);if(v==="E"){g.font="20px sans-serif";g.fillText("🚪",px+2,py+21)}}));if(!key){let k=null;grid.forEach((row,y)=>row.forEach((v,x)=>{if(v==="K")k={x,y}}));if(k){g.font="19px sans-serif";g.fillText("🗝️",k.x*T+20,k.y*T+33)}}grid.forEach((row,y)=>row.forEach((v,x)=>{if(v==="P"){}}));monsters.forEach(m=>{g.font="20px sans-serif";g.fillText("👾",m.x*T+20,m.y*T+33)});g.font="21px sans-serif";g.fillText("🧙",player.x*T+19,player.y*T+33);g.fillStyle="white";g.font="bold 15px sans-serif";g.fillText("FLOOR "+(floor+1)+"/3   HP "+"♥".repeat(hp)+"♡".repeat(3-hp)+"   POTIONS "+score+"   STEPS "+steps,14,345);g.fillStyle="#9eb4c9";g.font="12px sans-serif";g.fillText("FIND THE KEY → EXIT",440,22)}
function finish(win){alive=false, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();g.fillStyle="#07111ddd";g.fillRect(0,0,600,360);g.textAlign="center";g.fillStyle=win?"#9af4c8":"#ff9aa8";g.font="bold 32px sans-serif";g.fillText(win?"DUNGEON CLEARED!":"YOU WERE CAUGHT!",300,155);g.fillStyle="white";g.font="17px sans-serif";g.fillText("FLOORS "+(floor+1)+"/3 · POTIONS "+score+" · STEPS "+steps,300,195);g.textAlign="left"}
function turnMonsters(){for(const m of monsters){let dx=player.x-m.x,dy=player.y-m.y;if(Math.abs(dx)+Math.abs(dy)<=5){m.alert=true;let options=[[Math.sign(dx),0],[0,Math.sign(dy)],[0,0]].filter(d=>d[0]||d[1]).sort(()=>Math.random()-.5);for(const d of options){let nx=m.x+d[0],ny=m.y+d[1];if(grid[ny]?.[nx]&&grid[ny][nx]!=="#"&&!monsters.some(o=>o!==m&&o.x===nx&&o.y===ny)){m.x=nx;m.y=ny;break}}}else if(Math.random()<.35){let dirs=[[1,0],[-1,0],[0,1],[0,-1]].sort(()=>Math.random()-.5);for(const d of dirs){let nx=m.x+d[0],ny=m.y+d[1];if(grid[ny]?.[nx]&&grid[ny][nx]!=="#"&&!monsters.some(o=>o!==m&&o.x===nx&&o.y===ny)){m.x=nx;m.y=ny;break}}}}}
function move(e){const d={ArrowUp:[0,-1],w:[0,-1],ArrowDown:[0,1],s:[0,1],ArrowLeft:[-1,0],a:[-1,0],ArrowRight:[1,0],d:[1,0]}[e.key];if(!d||!alive)return;e.preventDefault();let nx=player.x+d[0],ny=player.y+d[1],v=grid[ny]?.[nx];if(!v||v==="#")return;player={x:nx,y:ny};steps++;
if(v==="K"){key=true;grid[ny][nx]=".";tone(900,.1)}
if(v==="P"){hp=Math.min(3,hp+1);score++;grid[ny][nx]=".";tone(700,.1)}
if(v==="E"){if(key){if(floor===2){draw();finish(true);return}else{load(floor+1);draw();return}}else{player.x-=d[0];player.y-=d[1]}}
turnMonsters();if(monsters.some(m=>m.x===player.x&&m.y===player.y)){hp--;monsters=monsters.filter(m=>m.x!==player.x||m.y!==player.y);if(hp<=0){draw();finish(false);return}}
draw()}
load(0);draw();window.addEventListener("keydown",move);clean=()=>{alive=false, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();window.removeEventListener("keydown",move)};
});
}
function goalkeeper(){
menu("PENALTY KEEPER: WORLD CUP","Face a five-shot shootout. Read the striker's run-up, then dive. Perfect saves build a streak and earn a golden glove.","START SHOOTOUT",()=>{
let shot=0,saves=0,streak=0,perfect=0;function next(){let direction=["LEFT","CENTRE","RIGHT"][Math.random()*3|0],fake=Math.random()<.25;$("#stage").innerHTML='<div style="width:min(500px,100%);text-align:center;color:#eaf5ff"><div class="extra-hud"><span>SHOT<b>'+(shot+1)+'/5</b></span><span>SAVES<b>'+saves+'</b></span><span>STREAK<b>'+streak+'</b></span></div><div style="font-size:76px;margin:12px">🥅</div><p style="color:#9ec5d9">The striker is '+(fake?"feinting…":"lining up…")+' Where will the shot go?</p><div style="display:flex;justify-content:center;gap:10px"><button class="extra-action" data-dir="LEFT">LEFT</button><button class="extra-action" data-dir="CENTRE">CENTRE</button><button class="extra-action" data-dir="RIGHT">RIGHT</button></div><p id="keeperResult" style="color:#cbe4f3">Choose your dive.</p></div>';$("#stage").querySelectorAll("[data-dir]").forEach(b=>b.onclick=()=>{let save=b.dataset.dir===direction;if(save){saves++;streak++;if(streak>=3)perfect++}else streak=0;shot++;$("#keeperResult").textContent=save?"SAVED! STRIKER WENT "+direction:"GOAL! SHOT WENT "+direction;$("#stage").querySelectorAll("[data-dir]").forEach(x=>x.disabled=true);setTimeout(()=>{if(shot===5){$("#stage").innerHTML='<div class="extra-result"><strong>'+saves+'/5</strong><span>SAVES MADE</span><p>'+(saves>=4?"GOLDEN GLOVES!":saves>=3?"SOLID PERFORMANCE":"BACK TO TRAINING")+'</p><p>Perfect streaks: '+perfect+'</p><button class="extra-start" id="keeperAgain">REMATCH</button></div>';$("#keeperAgain").onclick=()=>launch("goalkeeper")}else next()},700)})}next();
});
}

function wordsmith(){
menu("WORDSMITH: WORD RUSH","Type the target words exactly. Longer words, fast answers and streaks earn more points. 60 seconds.","START WORD RUSH",()=>{
const words=["galaxy","thunder","velocity","treasure","keyboard","nebula","rocket","adventure","crystal","shadow","circuit","gravity","diamond","phantom","lightning","machine","horizon","dimension","tournament","astronaut"];let score=0,time=60,streak=0,word="",done=false,timer;
$("#stage").innerHTML='<div style="width:min(480px,100%);text-align:center;color:#eaf5ff"><div class="extra-hud"><span>TIME<b id="wsTime">60</b></span><span>SCORE<b id="wsScore">0</b></span><span>STREAK<b id="wsStreak">0</b></span></div><h2 id="wsTarget" style="font:700 38px Space Grotesk;color:#9bdcff"></h2><input id="wsInput" autocomplete="off" spellcheck="false" style="width:100%;padding:14px;border-radius:8px;background:#1a3045;border:1px solid #5b86a4;color:white;font-size:20px;text-align:center"><p id="wsMsg" style="color:#9bb3c8">Type the word and press Enter</p></div>';let inp=$("#wsInput");function next(){word=words[Math.random()*words.length|0];$("#wsTarget").textContent=word;inp.value="";inp.focus()}function submit(e){if(e.key!=="Enter"||done)return;if(inp.value.trim().toLowerCase()===word){score+=word.length*2+streak*3;streak++;$("#wsMsg").textContent="PERFECT!";tone(820,.05)}else{streak=0;$("#wsMsg").textContent="Missed it — streak reset."}$("#wsScore").textContent=score;$("#wsStreak").textContent=streak;next()}inp.addEventListener("keydown",submit);next();timer=setInterval(()=>{time--;$("#wsTime").textContent=time;if(time<=0){done=true, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();clearInterval(timer);$("#stage").insertAdjacentHTML("beforeend",'<h2 style="color:#fff;text-align:center">TIME UP · '+score+' POINTS</h2><button id="wsAgain">PLAY AGAIN</button>');$("#wsAgain").onclick=()=>launch("wordsmith")}},1000);clean=()=>{done=true, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();clearInterval(timer);inp.removeEventListener("keydown",submit)};
});
}

function safecode(){
menu("SAFE CRACKER: SECURITY VAULT","Crack the secret four-digit code. Green = right digit and place; yellow = right digit, wrong place. Eight attempts. Duplicate digits are allowed.","CRACK THE SAFE",()=>{
let code=Array.from({length:4},()=>Math.random()*10|0),rows=[],done=false;function draw(msg="Attempts left: "+(8-rows.length)){$("#stage").innerHTML='<div style="width:min(440px,100%);text-align:center;color:#eaf5ff"><h2 style="font:700 25px Space Grotesk">🔐 SECURITY TERMINAL</h2><p style="color:#9bb3c8">Four digits · 8 attempts · duplicates allowed</p>'+rows.map(r=>'<p style="font:700 17px monospace;letter-spacing:5px">'+r.guess+'　<span style="color:#a8e7c7">'+r.exact+' green</span> <span style="color:#f6d17b">'+r.close+' yellow</span></p>').join("")+'<input id="codeGuess" inputmode="numeric" maxlength="4" placeholder="0000" style="padding:13px;width:160px;text-align:center;font-size:23px;letter-spacing:7px;background:#172b3d;color:white;border:1px solid #56748d;border-radius:8px"><button class="extra-action" id="codeTry">SUBMIT</button><p id="codeMsg">'+msg+'</p></div>';$("#codeTry").onclick=()=>{if(done)return;let guess=$("#codeGuess").value;if(!/^\d{4}$/.test(guess)){$("#codeMsg").textContent="Enter exactly four digits.";return}let exact=0,close=0,remaining={};for(let i=0;i<4;i++){if(+guess[i]===code[i])exact++;else remaining[code[i]]=(remaining[code[i]]||0)+1}for(let i=0;i<4;i++)if(+guess[i]!==code[i]&&remaining[+guess[i]]>0){close++;remaining[+guess[i]]--}rows.push({guess,exact,close});if(exact===4){done=true, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();draw("SAFE OPENED! PERFECT CRACK.");return}if(rows.length>=8){done=true, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();draw("LOCKED OUT. CODE: "+code.join(""));return}draw()}}draw();
});
}

function bubble(){
menu("BUBBLE LAB: POP CHALLENGE","Pop bubbles before they escape. Small bubbles are worth more, gold bubbles multiply your score and red bubbles cost a life. 45 seconds.","START BUBBLE RUN",()=>{
const c=canvas(600,360),g=c.getContext("2d");let bubbles=[],score=0,time=45,lives=3,combo=0,mult=1,spawn=0,last=0,raf,alive=true;
function add(){let r=11+Math.random()*23,roll=Math.random();bubbles.push({x:r+Math.random()*(600-2*r),y:375+r,r,vy:.7+Math.random()*1.7,dx:(Math.random()-.5)*.8,hue:roll<.12?48:roll<.25?0:190+Math.random()*100,type:roll<.12?"gold":roll<.25?"bad":"normal"})}
function click(e){let r=c.getBoundingClientRect(),x=(e.clientX-r.left)*600/r.width,y=(e.clientY-r.top)*360/r.height;for(let i=bubbles.length-1;i>=0;i--){let b=bubbles[i];if(Math.hypot(x-b.x,y-b.y)<b.r){if(b.type==="bad"){lives--;combo=0}else{combo++;mult=b.type==="gold"?3:1;score+=Math.max(1,Math.round(45/b.r))*mult+Math.floor(combo/5)*2}bubbles.splice(i,1);tone(b.type==="bad"?180:780,.06);return}}combo=0}
c.addEventListener("click",click);
function frame(t){if(!alive)return;let dt=Math.min(.04,(t-last)/1000||0);last=t;spawn+=dt;if(spawn>.34){spawn=0;add()}bubbles.forEach(b=>{b.y-=b.vy*60*dt;b.x+=b.dx*60*dt});if(bubbles.some(b=>b.y+b.r<0&&b.type!=="bad")){lives-=bubbles.filter(b=>b.y+b.r<0&&b.type!=="bad").length;bubbles=bubbles.filter(b=>b.y+b.r>=0)}else bubbles=bubbles.filter(b=>b.y+b.r>0);if(lives<=0)alive=false, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();
g.fillStyle="#10263d";g.fillRect(0,0,600,360);bubbles.forEach(b=>{g.beginPath();g.arc(b.x,b.y,b.r,0,7);g.fillStyle=b.type==="gold"?"#ffe17b55":b.type==="bad"?"#ff657655":"hsla("+b.hue+",85%,65%,.22)";g.fill();g.strokeStyle=b.type==="gold"?"#ffe17b":b.type==="bad"?"#ff6576":"hsla("+b.hue+",95%,78%,.9)";g.lineWidth=2;g.stroke();g.beginPath();g.arc(b.x-b.r*.3,b.y-b.r*.3,b.r*.18,0,7);g.fillStyle="#ffffffaa";g.fill()});g.fillStyle="white";g.font="bold 17px sans-serif";g.fillText("SCORE "+score+"   TIME "+time+"   LIVES "+"♥".repeat(Math.max(0,lives))+"   COMBO "+combo,14,25);
if(!alive){g.fillStyle="#07111ddd";g.fillRect(0,0,600,360);g.textAlign="center";g.fillStyle="#ff9aa8";g.font="bold 30px sans-serif";g.fillText("BUBBLE RUN OVER",300,170);g.fillStyle="white";g.font="18px sans-serif";g.fillText("FINAL SCORE "+score,300,205);g.textAlign="left";return}raf=requestAnimationFrame(frame)}
let timer=setInterval(()=>{time--;if(time<=0)alive=false},1000);raf=requestAnimationFrame(frame);clean=()=>{alive=false, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();clearInterval(timer);cancelAnimationFrame(raf);c.removeEventListener("click",click)};
});
}

function snake(){
menu("NEON SNAKE","A proper arcade snake run: chain food, grab power-ups, dodge hazards and beat your best. Arrow keys / WASD. P pauses.", "PLAY SNAKE",()=>{
const W=600,H=400,cell=20,cols=30,rows=20;
$("#stage").innerHTML='<div class="snake-shell"><div class="snake-hud"><span>SCORE <b id="snScore">0</b></span><span>BEST <b id="snBest">0</b></span><span>LEVEL <b id="snLevel">1</b></span><span>COMBO <b id="snCombo">x1</b></span></div><canvas id="snakeCanvas" width="600" height="400"></canvas><div class="snake-controls"><button data-dir="up">▲</button><div><button data-dir="left">◀</button><button data-dir="down">▼</button><button data-dir="right">▶</button></div><button id="snPause">PAUSE</button><button id="snRestart">RESTART</button></div><p class="snake-help">WASD / ARROWS · P TO PAUSE · GOLD = SCORE · CYAN = TEMPORARY SPEED BOOST</p></div>';
const c=$("#snakeCanvas"),g=c.getContext("2d");let body,dir,queue,food,power,obstacles,score,level,combo,boost,paused,dead,last,acc,raf,best=+(localStorage.getItem("nx-snake-best")||0);
function free(p){return !body.some(s=>s.x===p.x&&s.y===p.y)&&!obstacles.some(s=>s.x===p.x&&s.y===p.y)}
function spawn(){let p;do{p={x:Math.random()*cols|0,y:Math.random()*rows|0}}while(!free(p));return p}
function addObstacles(){obstacles=[];if(level<3)return;let n=Math.min(3+level,16);while(obstacles.length<n){let p=spawn();if(Math.abs(p.x-body[0].x)>5)obstacles.push(p)}}
function update(){if($("#snScore"))$("#snScore").textContent=score;if($("#snBest"))$("#snBest").textContent=best;if($("#snLevel"))$("#snLevel").textContent=level;if($("#snCombo"))$("#snCombo").textContent="x"+Math.max(1,combo)}
function fresh(){body=[{x:8,y:10},{x:7,y:10},{x:6,y:10}];dir={x:1,y:0};queue=[];score=0;level=1;combo=0;boost=0;paused=false;dead=false;obstacles=[];food=spawn();power=null;acc=0;last=0;update()}
function toggle(){if(!dead){paused=!paused;$("#snPause").textContent=paused?"RESUME":"PAUSE"}}
function key(e){let m={ArrowUp:[0,-1],w:[0,-1],ArrowDown:[0,1],s:[0,1],ArrowLeft:[-1,0],a:[-1,0],ArrowRight:[1,0],d:[1,0]},v=m[e.key];if(v){e.preventDefault();let base=queue.length?queue[queue.length-1]:dir;if(v[0]!==-base.x||v[1]!==-base.y)queue.push({x:v[0],y:v[1]});if(queue.length>2)queue.shift()}if(e.key.toLowerCase()==="p")toggle()}
function step(){if(dead||paused)return;if(queue.length)dir=queue.shift();let h={x:body[0].x+dir.x,y:body[0].y+dir.y};if(h.x<0||h.y<0||h.x>=cols||h.y>=rows||obstacles.some(o=>o.x===h.x&&o.y===h.y)||body.slice(0,-1).some(s=>s.x===h.x&&s.y===h.y)){dead=true, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();best=Math.max(best,score);localStorage.setItem("nx-snake-best",best);update();return}body.unshift(h);if(food&&h.x===food.x&&h.y===food.y){combo=Math.min(8,combo+1);score+=10+Math.max(0,combo-1)*2;food=spawn();if(score>=level*100){level++;addObstacles()}if(!power&&Math.random()<.2)power=spawn();best=Math.max(best,score);localStorage.setItem("nx-snake-best",best)}else if(power&&h.x===power.x&&h.y===power.y){score+=35;boost=Date.now()+6500;power=null;best=Math.max(best,score);localStorage.setItem("nx-snake-best",best)}else{body.pop();combo=0}update()}
function draw(t){if(dead)return;let dt=Math.min(.05,(t-last)/1000||0);last=t;if(!paused){acc+=dt;let interval=Math.max(.055,.135-(level-1)*.008-(boost>Date.now()?.025:0));while(acc>=interval){step();acc-=interval;if(dead)break}}g.fillStyle="#071521";g.fillRect(0,0,W,H);g.strokeStyle="#173044";g.lineWidth=1;for(let x=0;x<=W;x+=cell){g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke()}for(let y=0;y<=H;y+=cell){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}obstacles.forEach(o=>{g.fillStyle="#d35f6e";g.shadowColor="#ff526d";g.shadowBlur=10;g.fillRect(o.x*cell+2,o.y*cell+2,cell-4,cell-4);g.shadowBlur=0});if(food){g.fillStyle="#ffcb68";g.shadowColor="#ffb34e";g.shadowBlur=16;g.beginPath();g.arc(food.x*cell+10,food.y*cell+10,7,0,7);g.fill();g.shadowBlur=0}if(power){g.fillStyle="#6de5ff";g.shadowColor="#55dfff";g.shadowBlur=18;g.beginPath();g.arc(power.x*cell+10,power.y*cell+10,8,0,7);g.fill();g.shadowBlur=0}body.forEach((s,i)=>{g.fillStyle=i?"#28a99e":"#a1ffe2";g.shadowColor=i?"#29ddc0":"#a1ffe2";g.shadowBlur=i?5:13;g.beginPath();g.roundRect(s.x*cell+1,s.y*cell+1,cell-2,cell-2,6);g.fill()});g.shadowBlur=0;g.fillStyle="#dcecf7";g.font="bold 13px sans-serif";g.fillText(boost>Date.now()?"⚡ SPEED BOOST ACTIVE":"GOLD +10 · CYAN = SPEED BOOST",14,20);if(paused||dead){g.fillStyle="#03101bdc";g.fillRect(0,0,W,H);g.textAlign="center";g.fillStyle="#fff";g.font="bold 34px sans-serif";g.fillText(dead?"RUN OVER":"PAUSED",W/2,H/2-8);g.font="16px sans-serif";g.fillStyle="#9ec9dd";g.fillText(dead?"Score "+score+" · Best "+best:"Press P or RESUME to continue",W/2,H/2+24);g.textAlign="left"}raf=requestAnimationFrame(draw)}
$("#snPause").onclick=toggle;$("#snRestart").onclick=fresh;$("#stage").querySelectorAll("[data-dir]").forEach(b=>b.onclick=()=>{let m={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]},v=m[b.dataset.dir],base=queue.length?queue[queue.length-1]:dir;if(v[0]!==-base.x||v[1]!==-base.y)queue.push({x:v[0],y:v[1]})});window.addEventListener("keydown",key);fresh();raf=requestAnimationFrame(draw);clean=()=>{cancelAnimationFrame(raf);window.removeEventListener("keydown",key)};
});
}
function pong(){
menu("CYBER PONG","A full arcade match with spin, escalating ball speed, smart AI, mouse control and difficulty settings. First to 7 wins.", "START MATCH",()=>{
$("#stage").innerHTML='<div class="pong-shell"><div class="pong-hud"><span>YOU <b id="pgYou">0</b></span><span id="pgSet">SET 1 · FIRST TO 7</span><span>CPU <b id="pgCpu">0</b></span></div><div class="pong-options"><label>CPU LEVEL <select id="pgLevel"><option value="0.055">ROOKIE</option><option value="0.085" selected>PRO</option><option value="0.13">LEGEND</option></select></label><button id="pgPause">PAUSE</button><button id="pgReset">NEW MATCH</button></div><canvas id="pongCanvas" width="720" height="440"></canvas><p class="pong-help">W / S or ↑ / ↓ to move · Mouse movement also controls your paddle · Paddle edge adds spin.</p><div id="pgMessage" class="pong-message">FIRST SERVE · PRESS SPACE OR CLICK THE COURT</div></div>';
const c=$("#pongCanvas"),g=c.getContext("2d");let py=174,ey=174,bx=360,by=220,vx=0,vy=0,you=0,cpu=0,sets=0,serve=true,paused=false,over=false,raf=0,last=0,keys={},trail=[],sparks=[],ai=.085,hitCount=0,flash=0;const paddleH=92,ballR=8;
function resetBall(toward){bx=360;by=220;let speed=5.1+Math.min(3,hitCount*.12);vx=toward*speed;vy=(Math.random()-.5)*5;serve=true;$("#pgMessage").textContent="PRESS SPACE OR CLICK TO SERVE"}
function update(){ $("#pgYou").textContent=you;$("#pgCpu").textContent=cpu;$("#pgSet").textContent="SET "+(sets+1)+" · FIRST TO 7"}
function reset(){py=174;ey=174;you=0;cpu=0;sets=0;hitCount=0;over=false;paused=false;serve=true;trail=[];sparks=[];update();resetBall(Math.random()<.5?-1:1);$("#pgPause").textContent="PAUSE"}
function key(e){let k=e.key.toLowerCase();keys[k]=e.type==="keydown";if(["arrowup","arrowdown"," "].includes(k))e.preventDefault();if(e.type==="keydown"&&e.code==="Space"&&serve&&!over){serve=false;$("#pgMessage").textContent=""}if(e.type==="keydown"&&k==="p")toggle()}
function toggle(){if(over)return;paused=!paused;$("#pgPause").textContent=paused?"RESUME":"PAUSE";$("#pgMessage").textContent=paused?"MATCH PAUSED":serve?"PRESS SPACE OR CLICK TO SERVE":""}
function mouse(e){let r=c.getBoundingClientRect();py=(e.clientY-r.top)*440/r.height-paddleH/2}
function point(side){if(side==="you")you++;else cpu++;sets++;hitCount=0;update();if(you>=7||cpu>=7){over=true, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();$("#pgMessage").textContent=you>cpu?"VICTORY · YOU WIN THE MATCH":"MATCH LOST · RUN IT BACK";return}resetBall(side==="you"?-1:1)}
function collide(px,y,player){if(bx+ballR<px||bx-ballR>px+12||by+ballR<y||by-ballR>y+paddleH)return false;let offset=(by-(y+paddleH/2))/(paddleH/2),speed=Math.min(12,Math.hypot(vx,vy)+.35);vx=(player?1:-1)*Math.sqrt(Math.max(10,speed*speed*(1-offset*offset*.55)));vy=offset*speed*.82+(player?(keys.w||keys.arrowup?-1:keys.s||keys.arrowdown?1:0):0)*1.1;hitCount++;flash=1;for(let i=0;i<12;i++)sparks.push({x:bx,y:by,vx:(Math.random()-.5)*5,vy:(Math.random()-.5)*5,life:1});return true}
function draw(t){if(over)return;let dt=Math.min(.032,(t-last)/1000||0);last=t;if(!paused){if(keys.w||keys.arrowup)py-=390*dt;if(keys.s||keys.arrowdown)py+=390*dt;py=Math.max(0,Math.min(440-paddleH,py));let target=serve?220-paddleH/2:by-paddleH/2,diff=target-ey,aiSpeed=ai*4200;ey+=Math.max(-aiSpeed*dt,Math.min(aiSpeed*dt,diff));ey=Math.max(0,Math.min(440-paddleH,ey));if(!serve){bx+=vx*dt*60;by+=vy*dt*60;if(by<ballR||by>440-ballR){vy*=-1;by=Math.max(ballR,Math.min(440-ballR,by));for(let i=0;i<7;i++)sparks.push({x:bx,y:by,vx:(Math.random()-.5)*4,vy:(Math.random()-.5)*4,life:1})}if(vx<0)collide(26,py,true);else collide(682,ey,false);if(bx<-20)point("cpu");if(bx>740)point("you")}flash=Math.max(0,flash-dt*3)}
g.fillStyle="#061321";g.fillRect(0,0,720,440);g.fillStyle="#0a1d30";g.fillRect(12,12,696,416);g.strokeStyle="#31516c";g.lineWidth=2;g.setLineDash([10,13]);g.beginPath();g.moveTo(360,12);g.lineTo(360,428);g.stroke();g.setLineDash([]);g.strokeRect(12,12,696,416);g.fillStyle="#7bdcff";g.shadowColor="#59cfff";g.shadowBlur=flash*20+8;g.beginPath();g.roundRect(26,py,12,paddleH,6);g.fill();g.shadowColor="#b69aff";g.fillStyle="#b69aff";g.beginPath();g.roundRect(682,ey,12,paddleH,6);g.fill();g.shadowBlur=0;trail.unshift({x:bx,y:by});if(trail.length>9)trail.pop();trail.forEach((p,i)=>{g.globalAlpha=(1-i/trail.length)*.32;g.fillStyle="#a6eaff";g.beginPath();g.arc(p.x,p.y,ballR*(1-i*.07),0,7);g.fill()});g.globalAlpha=1;g.fillStyle="#fff";g.shadowColor="#9eeaff";g.shadowBlur=18;g.beginPath();g.arc(bx,by,ballR,0,7);g.fill();g.shadowBlur=0;sparks.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.life-=.035;g.globalAlpha=Math.max(0,p.life);g.fillStyle="#b9edff";g.fillRect(p.x,p.y,3,3)});sparks=sparks.filter(p=>p.life>0);g.globalAlpha=1;g.fillStyle="#d8eaff";g.font="bold 12px sans-serif";g.fillText("YOU",42,38);g.fillText("CPU",642,38);g.font="bold 38px sans-serif";g.fillText(you,300,65);g.fillText(cpu,395,65);if(serve||paused){g.fillStyle="#061321aa";g.fillRect(200,175,320,85);g.fillStyle="#fff";g.textAlign="center";g.font="bold 18px sans-serif";g.fillText(paused?"PAUSED":"READY TO SERVE",360,210);g.font="12px sans-serif";g.fillStyle="#9fc5df";g.fillText(paused?"Press P or Resume":"Space or click court to launch",360,235);g.textAlign="left"}raf=requestAnimationFrame(draw)}
$("#pgLevel").onchange=e=>{ai=+e.target.value};$("#pgPause").onclick=toggle;$("#pgReset").onclick=reset;c.addEventListener("mousemove",mouse);c.addEventListener("click",()=>{if(serve&&!over){serve=false;$("#pgMessage").textContent=""}});window.addEventListener("keydown",key);window.addEventListener("keyup",key);reset();raf=requestAnimationFrame(draw);clean=()=>{cancelAnimationFrame(raf);c.removeEventListener("mousemove",mouse);window.removeEventListener("keydown",key);window.removeEventListener("keyup",key)};
});
}
function game2048(){
menu("2048: TILE MASTERS","Merge matching tiles, chain combos and reach 2048. Keep moving — the board fills fast. Arrow keys / WASD.","PLAY 2048",()=>{
let board=Array(16).fill(0),score=0,best=+(localStorage.getItem("nx-2048-best")||0),won=false,over=false,combo=0;
const colors={2:"#d6e5e9",4:"#b5d5df",8:"#ffd08a",16:"#ffad72",32:"#ff8d72",64:"#f06d79",128:"#e9d76d",256:"#e8c34f",512:"#d9a83b",1024:"#c78c42",2048:"#a8dc70"};
function spawn(){let empty=board.map((v,i)=>v?null:i).filter(v=>v!==null);if(empty.length)board[empty[Math.random()*empty.length|0]]=Math.random()<.9?2:4}
function draw(){$("#stage").innerHTML='<div style="width:min(380px,100%);text-align:center"><div class="extra-hud"><span>SCORE<b>'+score+'</b></span><span>BEST<b>'+best+'</b></span><span>COMBO<b>x'+combo+'</b></span></div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:7px;background:#243b4b;padding:9px;border-radius:10px">'+board.map(n=>'<div style="aspect-ratio:1;display:grid;place-items:center;border-radius:7px;background:'+(colors[n]||"#30495b")+';color:#172636;font:bold '+(n>=1024?19:25)+'px Space Grotesk">'+(n||"")+'</div>').join("")+'</div><p id="tileMsg" style="color:#b9d5e5">'+(won?"2048 REACHED! Keep going for a higher tile.":over?"NO MOVES LEFT.":"Use arrow keys or WASD.")+'</p><button id="newBoard">NEW GAME</button></div>';$("#newBoard").onclick=init}
function init(){board=Array(16).fill(0);score=0;combo=0;won=false;over=false;spawn();spawn();draw()}
function move(d){if(over)return;let old=board.join(","),merged=0;for(let l=0;l<4;l++){let ids=Array.from({length:4},(_,i)=>d==="left"?l*4+i:d==="right"?l*4+3-i:d==="up"?i*4+l:(3-i)*4+l),v=ids.map(i=>board[i]).filter(Boolean);for(let i=0;i<v.length-1;i++)if(v[i]===v[i+1]){v[i]*=2;score+=v[i];merged++;v.splice(i+1,1)}while(v.length<4)v.push(0);ids.forEach((id,i)=>board[id]=v[i])}if(old!==board.join(",")){combo=merged?combo+1:0;spawn();best=Math.max(best,score);localStorage.setItem("nx-2048-best",best);if(board.includes(2048)&&!won){won=true;tone(900,.2)}over=!board.some(v=>!v)&&!board.some((v,i)=>i%4<3&&v===board[i+1]||i<12&&v===board[i+4]);draw()}}
function key(e){let m={ArrowLeft:"left",a:"left",ArrowRight:"right",d:"right",ArrowUp:"up",w:"up",ArrowDown:"down",s:"down"};if(m[e.key]){e.preventDefault();move(m[e.key])}}window.addEventListener("keydown",key);clean=()=>window.removeEventListener("keydown",key);init();
});
}

function memory(){
menu("MEMORY MATCH: NEON VAULT","Match 10 pairs. Each mismatch costs a move; find the special star pair for a bonus. Beat your best move count.","OPEN THE VAULT",()=>{
let vals=["🚀","🎮","👾","💎","🛸","⚡","🎧","🌙","🧪","🪐","🚀","🎮","👾","💎","🛸","⚡","🎧","🌙","🧪","🪐"].sort(()=>Math.random()-.5),open=[],done=[],moves=0,lock=false,seconds=0,timer;
function draw(){$("#stage").innerHTML='<div style="width:min(460px,100%);text-align:center"><div class="extra-hud"><span>MOVES<b>'+moves+'</b></span><span>MATCHED<b>'+done.length/2+'/10</b></span><span>TIME<b>'+seconds+'s</b></span></div><div style="display:grid;grid-template-columns:repeat(5,1fr);gap:7px">'+vals.map((v,i)=>'<button data-card="'+i+'" style="aspect-ratio:1;background:'+(done.includes(i)?"#244a4b":"#31516a")+';border:1px solid #648397;border-radius:8px;font-size:26px">'+(open.includes(i)||done.includes(i)?v:"?")+'</button>').join("")+'</div><p id="memoryMsg" style="color:#b9d5e2">Find all ten pairs.</p></div>';$("#stage").querySelectorAll("[data-card]").forEach(b=>b.onclick=()=>flip(+b.dataset.card))}
function flip(i){if(lock||open.includes(i)||done.includes(i))return;open.push(i);if(open.length===2){moves++;if(vals[open[0]]===vals[open[1]]){done.push(...open);if(vals[open[0]]==="🪐")$("#memoryMsg").textContent="STAR PAIR BONUS!";open=[]}else{lock=true;setTimeout(()=>{open=[];lock=false;draw()},650)}}draw();if(done.length===20){clearInterval(timer);$("#memoryMsg").textContent="VAULT OPENED! "+moves+" MOVES IN "+seconds+" SECONDS."}}
draw();timer=setInterval(()=>{seconds++;let b=$("#stage .extra-hud span:last-child b");if(b)b.textContent=seconds+"s"},1000);clean=()=>clearInterval(timer);
});
}

function reaction(){
menu("REACTION LAB: REFLEX TEST","Wait for the green signal, then click as fast as possible. False starts count against your score. Complete 5 rounds.","START TEST",()=>{
let round=1,times=[],state="ready",start=0,timeout=null;function draw(msg){$("#stage").innerHTML='<div style="width:min(500px,100%);text-align:center"><div class="extra-hud"><span>ROUND<b>'+round+'/5</b></span><span>BEST<b>'+(times.length?Math.min(...times):"—")+'</b></span></div><button id="reactPad" style="width:100%;height:230px;background:'+(state==="go"?"#267b51":state==="wait"?"#a14b55":"#294b63")+';color:white;border:0;border-radius:12px;font-size:25px;font-weight:800">'+msg+'</button><p id="reactStats" style="color:#c6dce7">'+(times.length?times.join(" ms · ")+" ms":"No attempts yet")+'</p></div>';$("#reactPad").onclick=click}
function begin(){state="wait";draw("WAIT FOR GREEN…");timeout=setTimeout(()=>{state="go";start=performance.now();draw("CLICK NOW!")},1000+Math.random()*3500)}
function click(){if(state==="wait"){clearTimeout(timeout);state="early";draw("FALSE START! CLICK TO RETRY");return}if(state==="ready"||state==="early"){begin();return}if(state==="go"){let ms=Math.round(performance.now()-start);times.push(ms);if(round===5){state="done";draw("FINISHED · AVERAGE "+Math.round(times.reduce((a,b)=>a+b,0)/5)+" ms");$("#reactPad").onclick=()=>launch("reaction")}else{round++;state="ready";draw(ms+" ms · NEXT ROUND?")}}}
draw("CLICK TO BEGIN");clean=()=>clearTimeout(timeout);
});
}

function clicker(){
menu("COSMIC CLICKER","Build a universe-spanning empire. Mine stars, unlock cosmic powers, fight anomalies, research technologies and ascend beyond reality.","ENTER THE COSMOS",()=>{
const SAVE="nx-cosmic-save";
let old={};try{old=JSON.parse(localStorage.getItem(SAVE)||"{}")}catch(e){}
let dust=Math.max(0,+old.dust||0),total=Math.max(0,+old.total||0),careerBase=Math.max(0,(+old.careerTotal||0)-Math.max(0,+old.total||0)),clickPower=Math.max(1,+old.clickPower||1),mult=Math.max(1,+old.mult||1),crit=Math.min(.75,+old.crit||.04),level=+old.level||0;
let owned=Array.from({length:10},(_,i)=>Math.max(0,+((old.owned||[])[i])||0));
let shards=Math.max(0,+old.shards||0),research=Array.isArray(old.research)?old.research:[],achievements=Array.isArray(old.achievements)?old.achievements:[];
let screen="empire",buyMode=1,overdriveUntil=+old.overdriveUntil||0,overdriveReady=+old.overdriveReady||0;
let novaReady=0,timeWarpReady=0,autoTapReady=0,combo=0,comboUntil=0,clicks=0,crits=0;
let event=null,eventEnd=0,nextEvent=Date.now()+45000,contractDay=old.contractDay||"",contractProgress=+old.contractProgress||0,contractClaimed=!!old.contractClaimed;
let bossHp=+old.bossHp||0,bossMax=+old.bossMax||0,bossName=old.bossName||"";
let anim=0,tick=null,saveTick=null,last=Date.now(),alive=true,toastTimer=null,rankMultiplier=Number(window.sigeonCosmicMultiplier)||1,lastRankCheck=0,lastScorePush=0;
const items=[
{name:"Lunar Drone",icon:"🛰️",base:15,power:.2,desc:"Autonomous moon-mining drones",unlock:0},
{name:"Comet Harvester",icon:"☄️",base:90,power:1.5,desc:"Harvest rare ice and stellar metals",unlock:0},
{name:"Nebula Lab",icon:"🧪",base:520,power:10,desc:"Turn nebula gas into pure energy",unlock:0},
{name:"Quantum Reactor",icon:"⚛️",base:3200,power:68,desc:"Convert quantum fluctuations",unlock:0},
{name:"Galaxy Engine",icon:"🌌",base:18000,power:420,desc:"A galaxy-sized production line",unlock:0},
{name:"Singularity Core",icon:"🕳️",base:110000,power:2800,desc:"Bottle a miniature black hole",unlock:0},
{name:"Dyson Swarm",icon:"☀️",base:850000,power:19000,desc:"Harvest the output of a star",unlock:0},
{name:"Time Foundry",icon:"⏳",base:6500000,power:145000,desc:"Forge energy from spare seconds",unlock:0},
{name:"Dimension Gate",icon:"🌀",base:52000000,power:1150000,desc:"Drain parallel universes",unlock:0},
{name:"Celestial Architect",icon:"👑",base:420000000,power:9800000,desc:"Design newborn galaxies",unlock:0}
];
const techs=[
{id:"tap",name:"Stellar Fingertips",desc:"+100% click power",cost:2,apply:()=>clickPower*=2},
{id:"engines",name:"Efficient Engines",desc:"+35% production",cost:3,apply:()=>mult*=1.35},
{id:"crit",name:"Quantum Fortune",desc:"+10% critical chance",cost:3,apply:()=>crit=Math.min(.75,crit+.10)},
{id:"offline",name:"Deep-Space Sleep",desc:"Offline earnings up to 24 hours",cost:4,apply:()=>{}},
{id:"nova",name:"Nova Capacitor",desc:"Nova Burst cooldown reduced",cost:5,apply:()=>{}},
{id:"star",name:"Stellar Resonance",desc:"+75% production",cost:6,apply:()=>mult*=1.75},
{id:"click2",name:"Supernova Touch",desc:"Triple click power",cost:7,apply:()=>clickPower*=3},
{id:"engine2",name:"Galactic Overclock",desc:"Double production",cost:10,apply:()=>mult*=2},
{id:"crit2",name:"Probability Engine",desc:"+15% critical chance",cost:12,apply:()=>crit=Math.min(.75,crit+.15)},
{id:"cosmic",name:"Cosmic Consciousness",desc:"+3× all production",cost:18,apply:()=>mult*=3},
{id:"offline2",name:"Time Capsule",desc:"Offline earnings are 100% efficient",cost:20,apply:()=>{}},
{id:"tap3",name:"Big Bang Fingerprint",desc:"×5 click power",cost:25,apply:()=>clickPower*=5}
];
const fmt=n=>n>=1e15?(n/1e15).toFixed(2)+"Qa":n>=1e12?(n/1e12).toFixed(2)+"T":n>=1e9?(n/1e9).toFixed(2)+"B":n>=1e6?(n/1e6).toFixed(2)+"M":n>=1e3?(n/1e3).toFixed(1)+"K":n.toFixed(n<10?1:0);
const ownedTotal=()=>owned.reduce((a,b)=>a+b,0);
const rawCps=()=>items.reduce((a,it,i)=>a+it.power*owned[i],0)*mult;
const careerTotal=()=>careerBase+total;
const cps=()=>rawCps()*rankMultiplier*(Date.now()<overdriveUntil?2:1)*(event==="stellar"&&Date.now()<eventEnd?2:1);
const cost=i=>Math.floor(items[i].base*Math.pow(1.16,owned[i]));
const shardsForAscension=()=>Math.floor(Math.sqrt(Math.max(0,total)/25000));
const day=()=>new Date().toISOString().slice(0,10);
if(contractDay!==day()){contractDay=day();contractProgress=0;contractClaimed=false}
const offlineLimit=research.includes("offline2")?86400:research.includes("offline")?64800:43200;
const offlineSeconds=Math.min(offlineLimit,Math.max(0,(Date.now()-(+old.last||Date.now()))/1000));
const offlineGain=rawCps()*rankMultiplier*offlineSeconds*(research.includes("offline2")?1:.5);
dust+=offlineGain;total+=offlineGain;
function save(){try{localStorage.setItem(SAVE,JSON.stringify({dust,total,careerTotal:careerTotal(),clickPower,mult,crit,level,owned,shards,research,achievements,last:Date.now(),overdriveUntil,overdriveReady,contractDay,contractProgress,contractClaimed,bossHp,bossMax,bossName}))}catch(e){}const now=Date.now();if(now-lastScorePush>15000&&window.sigeonRecordScore){lastScorePush=now;window.sigeonRecordScore("clicker",Math.floor(careerTotal()))}}
function priceFor(i,n){let sum=0;for(let k=0;k<n;k++)sum+=Math.floor(items[i].base*Math.pow(1.16,owned[i]+k));return sum}
function amount(i){if(buyMode===1)return 1;if(buyMode===10)return 10;let n=0,c=0;while(n<1000){let next=Math.floor(items[i].base*Math.pow(1.16,owned[i]+n));if(c+next>dust)break;c+=next;n++}return n}
function notify(msg){const el=$("#cosToast");if(!el)return;el.textContent=msg;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),1900)}
function unlock(id){if(!achievements.includes(id)){achievements.push(id);shards++;notify("ACHIEVEMENT UNLOCKED · +1 STAR SHARD")}}
function checkAchievements(){if(total>=100)unlock("first100");if(total>=10000)unlock("tenk");if(total>=1e6)unlock("million");if(total>=1e9)unlock("billion");if(ownedTotal()>=10)unlock("collector");if(ownedTotal()>=100)unlock("industrial");if(level>=1)unlock("reborn");if(research.length>=3)unlock("scientist");if(clicks>=100)unlock("clicker");if(crits>=25)unlock("lucky");if(owned[9]>=1)unlock("architect")}
function clickValue(){const critical=Math.random()<crit;let value=clickPower*mult*rankMultiplier*(critical?7:1)*(combo>=20?1.5:1);dust+=value;total+=value;clicks++;if(critical){crits++;burstText("CRITICAL! ×7")}else burstText("+"+fmt(value));combo++;comboUntil=Date.now()+2300;contractProgress=Math.min(100,contractProgress+1);if(critical)tone(990,.08,"sine",.05);else tone(560,.045,"triangle",.035);checkAchievements();refresh();save()}
function burstText(text){const el=document.createElement("i");el.className="cos-float";el.textContent=text;el.style.left=(24+Math.random()*52)+"%";el.style.top=(35+Math.random()*30)+"%";const p=$("#cosPlanet");if(p){p.appendChild(el);setTimeout(()=>el.remove(),1050)}}
function refresh(){const set=(id,v)=>{const e=$("#"+id);if(e)e.textContent=v};set("cosDust",fmt(dust));set("cosRate",fmt(cps())+"/sec");set("cosClickPower",fmt(clickPower*mult*rankMultiplier)+" / tap");set("cosShards",shards);set("cosCombo",combo);set("cosLevel",level);set("cosTotal",fmt(total));set("cosCrit",Math.round(crit*100)+"%");set("cosOwned",ownedTotal());set("cosRankBonus",rankMultiplier.toFixed(2)+"×");const bar=$("#cosComboBar");if(bar)bar.style.width=Math.min(100,combo/30*100)+"%";const over=$("#cosOverdrive");if(over){over.disabled=Date.now()<overdriveReady;over.textContent=Date.now()<overdriveUntil?"OVERDRIVE ACTIVE":Date.now()<overdriveReady?"RECHARGING "+Math.ceil((overdriveReady-Date.now())/1000)+"s":"ACTIVATE 2×"}}
function nav(){return '<div class="cosmic-nav">'+[["empire","✦ EMPIRE"],["research","⚗ RESEARCH"],["missions","☄ MISSIONS"],["records","🏆 RECORDS"]].map(x=>'<button data-tab="'+x[0]+'" class="'+(screen===x[0]?"active":"")+'">'+x[1]+'</button>').join("")+'</div>'}
function render(){
let head='<div class="cosmic-game cosmic-upgraded cos-v3"><div class="cos-v3-head"><div class="cos-v3-brand"><small>THE INFINITE FRONTIER</small><h2>COSMIC <span>CLICKER</span></h2><p>Every tap creates a universe.</p></div><div class="cos-v3-reserve"><small>STARDUST RESERVE</small><b id="cosDust">'+fmt(dust)+'</b><span>✦ LIFETIME · <i id="cosTotal">'+fmt(total)+'</i></span></div></div><div class="cos-v3-stats"><div><small>PRODUCTION</small><b id="cosRate">'+fmt(cps())+'/sec</b></div><div><small>CLICK POWER</small><b id="cosClickPower">'+fmt(clickPower*mult)+'</b></div><div><small>STAR SHARDS</small><b id="cosShards">'+shards+'</b></div><div><small>GENERATORS</small><b id="cosOwned">'+ownedTotal()+'</b></div><div><small>GALACTIC RANK BONUS</small><b id="cosRankBonus">'+rankMultiplier.toFixed(2)+'×</b></div></div><div class="cos-v3-universe"><canvas id="cosSky" width="900" height="270"></canvas><div class="cos-v3-planet" id="cosPlanet"><div class="cos-v3-ring"></div><div class="cos-v3-core">✦</div><button id="cosClick" aria-label="Collect stardust"><b>CREATE</b><small>CLICK TO COLLECT</small></button></div><div class="cos-v3-combo"><span>CLICK COMBO · <b id="cosCombo">'+combo+'</b></span><i><b id="cosComboBar"></b></i></div><div class="cos-v3-level">ASCENSION '+level+' · '+fmt(total)+' LIFETIME STARDUST</div></div><div class="cos-v3-actions"><button id="cosOverdrive" '+(Date.now()<overdriveReady?"disabled":"")+'>ACTIVATE 2× OVERDRIVE</button><button id="cosNova" '+(Date.now()<novaReady?"disabled":"")+'>✹ NOVA BURST</button><button id="cosWarp" '+(Date.now()<timeWarpReady?"disabled":"")+'>⌛ TIME WARP</button><button id="cosAuto" '+(Date.now()<autoTapReady?"disabled":"")+'>⚡ AUTO TAP</button></div><div class="cos-v3-event" id="cosEvent">'+(event&&Date.now()<eventEnd?"COSMIC EVENT ACTIVE · "+(event==="stellar"?"STELLAR SURGE 2× PRODUCTION":"GOLDEN COMET · CLICK FOR BONUS"):"SCANNING THE COSMOS FOR ANOMALIES…")+'</div>'+nav();
let content="";
if(screen==="empire"){
content='<div class="cos-v3-section-title"><div><small>BUILD YOUR EMPIRE</small><h3>GENERATOR FLEET</h3></div><div class="cos-v3-buy">BUY <button data-quantity="1" class="'+(buyMode===1?"selected":"")+'">×1</button><button data-quantity="10" class="'+(buyMode===10?"selected":"")+'">×10</button><button data-quantity="max" class="'+(buyMode==="max"?"selected":"")+'">MAX</button></div></div><div class="cosmic-shop">'+items.map((it,i)=>{const n=amount(i),price=n?priceFor(i,n):cost(i);return '<article class="cosmic-item cos-v3-item '+(owned[i]?"owned":"")+'"><div class="cosmic-item-icon">'+it.icon+'</div><div class="cosmic-item-info"><b>'+it.name+'</b><small>'+it.desc+'</small><em>+'+fmt(it.power*mult)+'/sec EACH · OWNED '+owned[i]+'</em></div><button data-buy="'+i+'" '+(!n||dust<price?"disabled":"")+'><b>'+(n?"BUY ×"+n:"NEED MORE")+'</b><small>✦ '+fmt(price)+'</small></button></article>'}).join("")+'</div><div class="cosmic-upgrades cos-v3-upgrades"><h3>✧ CAPTAIN MODULES</h3><div class="cosmic-upgrade-grid"><button id="cosBoost" '+(dust<Math.floor(60*Math.pow(2.1,clickPower-1))?"disabled":"")+'><b>⚡ POWER GLOVES</b><small>+1 base click · Cost '+fmt(Math.floor(60*Math.pow(2.1,clickPower-1)))+'</small></button><button id="cosCritUpgrade" '+(dust<Math.floor(250*Math.pow(2,crit*10-.4))||crit>=.75?"disabled":"")+'><b>💫 LUCKY MATRIX</b><small>+5% critical chance · Current '+Math.round(crit*100)+'%</small></button></div></div>';
}else if(screen==="research"){
content='<div class="cosmic-upgrades cos-v3-upgrades"><h3>⚗ THE OBSERVATORY · PERMANENT RESEARCH</h3><p class="cosmic-subtext">Spend Star Shards to unlock technologies. These upgrades survive ascension.</p><div class="cosmic-research-grid">'+techs.map(t=>'<article class="cosmic-tech"><div><b>'+t.name+'</b><small>'+t.desc+'</small></div><button data-tech="'+t.id+'" '+(research.includes(t.id)||shards<t.cost?"disabled":"")+'>'+(research.includes(t.id)?"UNLOCKED":"✧ "+t.cost+" SHARDS")+'</button></article>').join("")+'</div></div><div class="cosmic-upgrades cos-v3-upgrades"><h3>🌠 ASCENSION GATE</h3><p class="cosmic-subtext">Sacrifice this run to gain permanent Star Shards and a +25% production bonus per ascension.</p><div class="cosmic-prestige"><strong>'+shardsForAscension()+'</strong><span>STAR SHARDS READY TO CLAIM</span><button id="cosAscend" '+(shardsForAscension()<1?"disabled":"")+'>ASCEND BEYOND REALITY</button></div></div>';
}else if(screen==="missions"){
const tasks=[["Tap the cosmic core 100 times",Math.min(100,contractProgress),100,"DAILY"],["Own 10 generators",Math.min(10,ownedTotal()),10,"FLEET"],["Earn 10,000 lifetime Stardust",Math.min(10000,total),10000,"ECONOMY"]];
content='<div class="cosmic-upgrades cos-v3-upgrades"><h3>☄ COMMANDER CONTRACTS</h3><p class="cosmic-subtext">Complete objectives to collect Star Shards and expand your empire.</p><div class="cos-v3-missions">'+tasks.map((t,i)=>'<div class="cos-v3-mission"><small>'+t[3]+'</small><b>'+t[0]+'</b><div class="cosmic-progress"><span style="width:'+(t[1]/t[2]*100)+'%"></span></div><span>'+fmt(t[1])+' / '+fmt(t[2])+'</span>'+(i===0?'<button id="cosMission" '+(contractProgress<100||contractClaimed?"disabled":"")+'>'+(contractClaimed?"CLAIMED":"CLAIM +1 SHARD")+'</button>':i===1?'<button id="cosFleetReward" '+(ownedTotal()<10||achievements.includes("fleetReward")?"disabled":"")+'>'+(achievements.includes("fleetReward")?"CLAIMED":"CLAIM +1 SHARD")+'</button>':'<button id="cosEconomyReward" '+(total<10000||achievements.includes("economyReward")?"disabled":"")+'>'+(achievements.includes("economyReward")?"CLAIMED":"CLAIM +1 SHARD")+'</button>')+'</div>').join("")+'</div></div><div class="cosmic-upgrades cos-v3-upgrades"><h3>🌠 COSMIC ANOMALY</h3><p class="cosmic-subtext">'+(bossHp>0?"A "+bossName+" is attacking your universe. Deal damage with Nova Burst or click the anomaly.":"No anomaly detected. A cosmic boss appears as your empire grows.")+'</p><div class="cos-v3-boss"><b id="cosBossHp">'+(bossHp>0?fmt(bossHp)+" / "+fmt(bossMax)+" HP":"NO ACTIVE BOSS")+'</b><div class="cosmic-progress"><span id="cosBossBar" style="width:'+(bossHp>0?bossHp/bossMax*100:0)+'%"></span></div><button id="cosBossAttack" '+(bossHp<=0?"disabled":"")+'>'+(bossHp>0?"ATTACK ANOMALY":"ANOMALY DEFEATED")+'</button></div></div>';
}else{
const ach=[["first100","FIRST LIGHT","Earn 100 lifetime Stardust"],["tenk","COSMIC INVESTOR","Earn 10K lifetime Stardust"],["million","MILLIONAIRE","Earn 1M lifetime Stardust"],["billion","UNIVERSE BUILDER","Earn 1B lifetime Stardust"],["collector","FLEET COMMANDER","Own 10 generators"],["industrial","INDUSTRIAL AGE","Own 100 generators"],["reborn","REBIRTH","Ascend once"],["scientist","SCIENTIST","Unlock 3 technologies"],["clicker","CLICK STORM","Click 100 times"],["lucky","LUCKY STAR","Land 25 critical taps"],["architect","GOD OF WORLDS","Own a Celestial Architect"]];
content='<div class="cosmic-upgrades cos-v3-upgrades"><h3>🏆 HALL OF THE COSMOS</h3><div class="cosmic-achievements">'+ach.map(a=>'<div class="cosmic-achievement '+(achievements.includes(a[0])?"done":"")+'"><b>'+(achievements.includes(a[0])?"✦":"◇")+' '+a[1]+'</b><small>'+a[2]+'</small></div>').join("")+'</div></div><div class="cosmic-footer"><span>ASCENSION '+level+' · '+fmt(total)+' LIFETIME DUST</span><button id="cosReset">RESET SAVE</button></div>';
}
$("#stage").innerHTML=head+content+'<div class="cos-v3-toast" id="cosToast"></div></div>';
$("#cosClick").onclick=clickValue;
$("#stage").querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>{screen=b.dataset.tab;render()});
$("#stage").querySelectorAll("[data-quantity]").forEach(b=>b.onclick=()=>{buyMode=b.dataset.quantity==="max"?"max":+b.dataset.quantity;render()});
$("#stage").querySelectorAll("[data-buy]").forEach(b=>b.onclick=()=>{const i=+b.dataset.buy,n=amount(i),price=priceFor(i,n);if(!n||dust<price)return;dust-=price;owned[i]+=n;tone(740,.1,"triangle",.04);checkAchievements();render();save()});
const bind=(id,fn)=>{const e=$("#"+id);if(e)e.onclick=fn};
bind("cosOverdrive",()=>{if(Date.now()<overdriveReady)return;overdriveUntil=Date.now()+30000;overdriveReady=Date.now()+120000;notify("OVERDRIVE ONLINE · 2× PRODUCTION");refresh();save()});
bind("cosNova",()=>{if(Date.now()<novaReady)return;const damage=Math.max(50,(rawCps()*8+clickPower*30)*rankMultiplier);dust+=damage;total+=damage;novaReady=Date.now()+(research.includes("nova")?25000:40000);burstText("NOVA BURST +"+fmt(damage));tone(880,.3,"sawtooth",.05);refresh();save()});
bind("cosWarp",()=>{if(Date.now()<timeWarpReady)return;const gain=cps()*120;dust+=gain;total+=gain;timeWarpReady=Date.now()+90000;notify("TIME WARP · +"+fmt(gain));refresh();save()});
bind("cosAuto",()=>{if(Date.now()<autoTapReady)return;const gain=clickPower*mult*rankMultiplier*25;dust+=gain;total+=gain;autoTapReady=Date.now()+60000;notify("AUTO TAP · +"+fmt(gain));refresh();save()});
bind("cosBoost",()=>{const c=Math.floor(60*Math.pow(2.1,clickPower-1));if(dust>=c){dust-=c;clickPower++;render();save()}});
bind("cosCritUpgrade",()=>{const c=Math.floor(250*Math.pow(2,crit*10-.4));if(dust>=c&&crit<.75){dust-=c;crit=Math.min(.75,crit+.05);render();save()}});
$("#stage").querySelectorAll("[data-tech]").forEach(b=>b.onclick=()=>{const t=techs.find(x=>x.id===b.dataset.tech);if(!t||research.includes(t.id)||shards<t.cost)return;shards-=t.cost;research.push(t.id);t.apply();checkAchievements();render();save()});
bind("cosAscend",()=>{const gain=shardsForAscension();if(gain<1||!confirm("Ascend for "+gain+" Star Shards? Your generators and current Stardust reset. Research and achievements stay."))return;shards+=gain;level++;mult+=.25;careerBase+=total;dust=0;total=0;clickPower=1;crit=.04;owned=Array(10).fill(0);overdriveUntil=0;overdriveReady=0;render();save();tone(980,.35,"sine",.06)});
bind("cosMission",()=>{if(contractProgress>=100&&!contractClaimed){contractClaimed=true;shards++;render();save()}});
bind("cosFleetReward",()=>{if(ownedTotal()>=10&&!achievements.includes("fleetReward")){achievements.push("fleetReward");shards++;render();save()}});
bind("cosEconomyReward",()=>{if(total>=10000&&!achievements.includes("economyReward")){achievements.push("economyReward");shards++;render();save()}});
bind("cosBossAttack",()=>{if(bossHp<=0)return;const dmg=Math.max(10,clickPower*mult*5+rawCps()*.5);bossHp=Math.max(0,bossHp-dmg);if(!bossHp){const reward=Math.max(1,Math.floor(bossMax*.08));dust+=reward;total+=reward;shards+=2;notify("ANOMALY DESTROYED · +2 STAR SHARDS")}render();save()});
bind("cosReset",()=>{if(confirm("Erase all Cosmic Clicker progress, including Star Shards and research?")){dust=0;total=0;careerBase=0;clickPower=1;mult=1;crit=.04;level=0;owned=Array(10).fill(0);shards=0;research=[];achievements=[];contractProgress=0;contractClaimed=false;bossHp=0;bossMax=0;overdriveUntil=0;overdriveReady=0;save();render()}});
refresh();
}
function clickValue(){if(Date.now()>comboUntil)combo=0;clickValueInner()}
function clickValueInner(){const critical=Math.random()<crit;let value=clickPower*mult*(critical?7:1)*(combo>=20?1.5:1);if(event==="comet"&&Date.now()<eventEnd){value+=Math.max(100,rawCps()*60);event=null;eventEnd=0;nextEvent=Date.now()+60000;notify("GOLDEN COMET CAPTURED · BONUS "+fmt(value))}dust+=value;total+=value;clicks++;if(critical){crits++;burstText("CRITICAL! ×7")}else burstText("+"+fmt(value));combo++;comboUntil=Date.now()+2300;contractProgress=Math.min(100,contractProgress+1);if(critical)tone(990,.08,"sine",.05);else tone(560,.045,"triangle",.035);checkAchievements();refresh();save()}
function drawSky(){if(!alive)return;const c=$("#cosSky");if(!c)return;const g=c.getContext("2d"),w=c.width,h=c.height,t=Date.now()/1000;g.clearRect(0,0,w,h);const grad=g.createLinearGradient(0,0,0,h);grad.addColorStop(0,"#090d25");grad.addColorStop(1,"#29204a");g.fillStyle=grad;g.fillRect(0,0,w,h);for(let i=0;i<110;i++){let x=(i*83+t*(i%3+1)*5)%w,y=(i*47)%h;g.globalAlpha=.35+.55*Math.sin(t*2+i);g.fillStyle=i%8===0?"#a8e8ff":"#fff";g.fillRect(x,y,2+(i%3),2+(i%3))}g.globalAlpha=1;g.strokeStyle="#8b77ff44";g.lineWidth=2;for(let i=0;i<4;i++){g.beginPath();g.ellipse(450,165,140+i*65,35+i*15,Math.sin(t*.1)*.15,0,Math.PI*2);g.stroke()}anim=requestAnimationFrame(drawSky)}
function spawnEvent(){if(event&&Date.now()<eventEnd)return;event=Math.random()<.55?"stellar":"comet";eventEnd=Date.now()+18000;notify(event==="stellar"?"STELLAR SURGE · PRODUCTION DOUBLED":"GOLDEN COMET · CLICK THE CORE FOR A HUGE BONUS");const ev=$("#cosEvent");if(ev)ev.textContent=event==="stellar"?"☀ STELLAR SURGE · 2× PRODUCTION":"☄ GOLDEN COMET · CLICK CORE TO COLLECT BONUS"}
function update(){if(!alive)return;const now=Date.now(),dt=Math.min(2,(now-last)/1000);last=now;if(now>comboUntil&&combo){combo=0;refresh()}if(event&&now>=eventEnd){event=null;nextEvent=now+60000;const ev=$("#cosEvent");if(ev)ev.textContent="SCANNING THE COSMOS FOR ANOMALIES…"}if(!event&&now>=nextEvent)spawnEvent();if(event==="comet"&&now<eventEnd){const core=$("#cosClick");if(core)core.dataset.comet="1"}else{const core=$("#cosClick");if(core)delete core.dataset.comet}
 const gain=cps()*dt;dust+=gain;total+=gain;if(event==="stellar"&&now<eventEnd){}if(now<autoTapReady){}checkAchievements();
 if(now-lastRankCheck>30000&&window.sigeonRefreshCosmicRank){lastRankCheck=now;window.sigeonRefreshCosmicRank().then(v=>{rankMultiplier=Number(v)||1;refresh()}).catch(()=>{})}if(bossHp<=0&&total>5000&&Math.random()<.002){bossName=["VOID LEVIATHAN","STAR EATER","CHRONO TITAN"][Math.floor(Math.random()*3)];bossMax=Math.max(500,rawCps()*120+total*.025);bossHp=bossMax;screen="missions";render();notify("COSMIC ANOMALY DETECTED · "+bossName)}
 if(screen==="empire"){$("#stage").querySelectorAll("[data-buy]").forEach(b=>{const i=+b.dataset.buy,n=amount(i);b.disabled=!n||dust<priceFor(i,n)})}
 refresh();if(Math.floor(now/1000)!==Math.floor((now-dt*1000)/1000))save()}
checkAchievements();render();
if(offlineGain>0)notify("WELCOME BACK · +"+fmt(offlineGain)+" OFFLINE STARDUST");
tick=setInterval(update,1000);
anim=requestAnimationFrame(drawSky);
clean=()=>{alive=false, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();clearInterval(tick);cancelAnimationFrame(anim);clearTimeout(toastTimer);if(window.sigeonRecordScore)window.sigeonRecordScore("clicker",Math.floor(careerTotal()));save()};
});
}
function breakout(){
menu("NEON BREAKER","Three stages, reinforced bricks, power-ups, combo scoring and three lives. Mouse or A/D to move · SPACE to launch.","START ARCADE",()=>{
const c=canvas(600,380),g=c.getContext("2d");let px=255,bx=300,by=330,vx=3,vy=-3.5,started=false,score=0,lives=3,level=1,bricks=[],drops=[],wide=0,slow=0,raf,alive=true,keys={},last=0;
function make(){bricks=Array.from({length:60},(_,i)=>({x:15+i%10*58,y:42+(i/10|0)*23,hp:level>1&&(i/10|0)%2===0?2:1,row:i/10|0}))}
function move(e){let r=c.getBoundingClientRect();px=(e.clientX-r.left)*600/r.width-(wide>0?60:45)}
function key(e){keys[e.key.toLowerCase()]=e.type==="keydown";if(e.code==="Space"){e.preventDefault();started=true}}window.addEventListener("keydown",key);window.addEventListener("keyup",key);c.addEventListener("mousemove",move);
function reset(){started=false;bx=px+45;by=320;vx=(Math.random()<.5?-1:1)*3;vy=-3.5}
function frame(t){if(!alive)return;let dt=Math.min(.04,(t-last)/1000||.016);last=t;let w=wide>0?120:90;if(keys.a||keys.arrowleft)px-=380*dt;if(keys.d||keys.arrowright)px+=380*dt;px=Math.max(0,Math.min(600-w,px));if(started){bx+=vx*(slow>0?.75:1);by+=vy*(slow>0?.75:1);if(bx<7||bx>593)vx=-vx;if(by<7)vy=Math.abs(vy);if(vy>0&&by>325&&by<343&&bx>px&&bx<px+w){let hit=(bx-(px+w/2))/(w/2);vx=hit*5;vy=-Math.sqrt(Math.max(8,25-vx*vx));tone(600,.04)}for(let b of bricks)if(b.hp>0&&bx>b.x&&bx<b.x+52&&by>b.y&&by<b.y+16){b.hp--;vy=-vy;if(!b.hp){score+=20;if(Math.random()<.14)drops.push({x:b.x+25,y:b.y,type:["wide","slow","life"][Math.random()*3|0]})}break}drops.forEach(d=>{d.y+=120*dt;if(d.y>320&&d.y<350&&d.x>px&&d.x<px+w){d.hit=true;if(d.type==="wide")wide=10;if(d.type==="slow")slow=8;if(d.type==="life")lives=Math.min(5,lives+1)}});drops=drops.filter(d=>!d.hit&&d.y<390);wide=Math.max(0,wide-dt);slow=Math.max(0,slow-dt);if(by>380){lives--;if(lives<=0)alive=false, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();else reset()}if(bricks.every(b=>b.hp<=0)){level++;if(level>3)alive=false, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();else{make();reset()}}}
g.fillStyle="#071522";g.fillRect(0,0,600,380);bricks.forEach(b=>{if(b.hp){g.fillStyle=["#51d4e8","#688df1","#a17cf0","#e77eb6","#ed9d69","#e6cf70"][b.row];g.fillRect(b.x,b.y,52,16);if(b.hp===2){g.fillStyle="#fff";g.fillRect(b.x+5,b.y+6,42,3)}}});drops.forEach(d=>{g.fillStyle=d.type==="life"?"#ff8b9b":d.type==="wide"?"#8ce9ff":"#c5a5ff";g.fillRect(d.x-7,d.y-7,14,14)});g.fillStyle="#78dcff";g.fillRect(px,350,w,10);g.fillStyle="#fff";g.beginPath();g.arc(bx,by,7,0,7);g.fill();g.fillStyle="white";g.font="bold 15px sans-serif";g.fillText("SCORE "+score+"   LIVES "+"♥".repeat(lives)+"   LEVEL "+Math.min(3,level)+"/3",14,23);if(!started){g.fillText("PRESS SPACE OR CLICK TO LAUNCH",190,290);c.onclick=()=>started=true}else c.onclick=null;
if(!alive){g.fillStyle="#07111ddd";g.fillRect(0,0,600,380);g.textAlign="center";g.fillStyle(level>3?"#9af4c8":"#ff9aaa");g.font="bold 30px sans-serif";g.fillText(level>3?"ALL SECTORS CLEARED":"GAME OVER",300,180);g.fillStyle="white";g.font="18px sans-serif";g.fillText("FINAL SCORE "+score,300,215);g.textAlign="left";return}raf=requestAnimationFrame(frame)}
make();raf=requestAnimationFrame(frame);clean=()=>{alive=false, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();cancelAnimationFrame(raf);window.removeEventListener("keydown",key);window.removeEventListener("keyup",key);c.removeEventListener("mousemove",move)};
});
}

function mines(){
menu("MINEFIELD: EXPERT SWEEP","Choose a difficulty. Reveal every safe tile, flag suspected mines and use number clues. First click is safe.","START SWEEP",()=>{
let size=10,mineCount=15,grid=[],rev=new Set(),flags=new Set(),ended=false,seconds=0,timer;
function setup(){grid=Array(size*size).fill(0);rev.clear();flags.clear();ended=false;seconds=0;let count=0;while(count<mineCount){let i=Math.random()*grid.length|0;if(grid[i]!==-1){grid[i]=-1;count++}}for(let i=0;i<grid.length;i++)if(grid[i]!==-1){let n=0,x=i%size,y=i/size|0;for(let yy=Math.max(0,y-1);yy<=Math.min(size-1,y+1);yy++)for(let xx=Math.max(0,x-1);xx<=Math.min(size-1,x+1);xx++)if(grid[yy*size+xx]===-1)n++;grid[i]=n}draw()}
function reveal(i){if(ended||rev.has(i)||flags.has(i))return;if(rev.size===0&&grid[i]===-1){let j=grid.findIndex((v,k)=>v!==-1&&k!==i);if(j>=0){grid[i]=grid[j];grid[j]=-1}for(let k=0;k<grid.length;k++)if(grid[k]!==-1){let n=0,x=k%size,y=k/size|0;for(let yy=Math.max(0,y-1);yy<=Math.min(size-1,y+1);yy++)for(let xx=Math.max(0,x-1);xx<=Math.min(size-1,x+1);xx++)if(grid[yy*size+xx]===-1)n++;grid[k]=n}}if(grid[i]===-1){ended=true;draw();$("#mineStatus").textContent="BOOM! You hit a mine.";return}let stack=[i];while(stack.length){let k=stack.pop();if(rev.has(k)||grid[k]===-1)continue;rev.add(k);if(grid[k]===0){let x=k%size,y=k/size|0;for(let yy=Math.max(0,y-1);yy<=Math.min(size-1,y+1);yy++)for(let xx=Math.max(0,x-1);xx<=Math.min(size-1,x+1);xx++){let j=yy*size+xx;if(!rev.has(j)&&grid[j]!==-1)stack.push(j)}}}if(rev.size===size*size-mineCount){ended=true;$("#mineStatus").textContent="FIELD CLEARED!"}draw()}
function draw(){$("#stage").innerHTML='<div style="width:min(440px,100%);text-align:center"><div class="extra-hud"><span>MINES LEFT<b>'+Math.max(0,mineCount-flags.size)+'</b></span><span>REVEALED<b>'+rev.size+'</b></span><span>TIME<b>'+seconds+'s</b></span></div><div style="display:grid;grid-template-columns:repeat('+size+',1fr);gap:3px">'+grid.map((v,i)=>'<button data-mine="'+i+'" style="aspect-ratio:1;padding:0;min-width:0;background:'+(rev.has(i)?"#1b2b39":"#38617a")+';border:1px solid #5b8298;color:'+(v===1?"#76c9ff":v===2?"#84e0a6":"white")+';font-weight:bold;font-size:14px">'+(rev.has(i)?(v===-1?"💥":v||""):flags.has(i)?"⚑":"")+'</button>').join("")+'</div><p id="mineStatus" style="color:#b9d7e5"></p><button id="mineAgain">NEW FIELD</button></div>';$("#stage").querySelectorAll("[data-mine]").forEach(b=>{let i=+b.dataset.mine;b.onclick=()=>reveal(i);b.oncontextmenu=e=>{e.preventDefault();if(!ended&&!rev.has(i)){flags.has(i)?flags.delete(i):flags.add(i);draw()}}});$("#mineAgain").onclick=()=>setup()}
setup();timer=setInterval(()=>{if(!ended){seconds++;let t=$("#stage .extra-hud span:last-child b");if(t)t.textContent=seconds+"s"}},1000);clean=()=>clearInterval(timer);
});
}

function tictactoe(){
menu("TIC-TAC-TOE: CHAMPIONSHIP","Challenge the computer across a best-of-three series. Choose X or O and try to outsmart the AI.","START MATCH",()=>{
let board=Array(9).fill(""),you="X",wins=0,losses=0,round=1,over=false;const lines=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
function result(b){for(let l of lines)if(b[l[0]]&&b[l[0]]===b[l[1]]&&b[l[1]]===b[l[2]])return b[l[0]];return b.every(Boolean)?"draw":null}
function ai(){let empt=board.map((v,i)=>v?null:i).filter(v=>v!==null);for(let i of empt){let b=board.slice();b[i]="O";if(result(b)==="O")return i}for(let i of empt){let b=board.slice();b[i]="X";if(result(b)==="X")return i}if(!board[4])return 4;return empt[Math.random()*empt.length|0]}
function draw(msg="Your turn"){ $("#stage").innerHTML='<div style="width:min(360px,100%);text-align:center"><div class="extra-hud"><span>YOU<b>'+wins+'</b></span><span>CPU<b>'+losses+'</b></span><span>ROUND<b>'+round+'/3</b></span></div><h3 style="color:#d5eaf5">'+msg+'</h3><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">'+board.map((v,i)=>'<button data-ttt="'+i+'" style="height:90px;font-size:38px;background:#1e394d;border:1px solid #54758a;color:'+(v==="X"?"#83dfff":"#ff9bb3")+'">'+v+'</button>').join("")+'</div><p style="color:#a8c5d5">Best of three · you are X</p></div>';$("#stage").querySelectorAll("[data-ttt]").forEach(b=>b.onclick=()=>play(+b.dataset.ttt))}
function nextRound(msg){over=true, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();draw(msg);if(round<3){$("#stage").insertAdjacentHTML("beforeend",'<button id="tttNext">NEXT ROUND</button>');$("#tttNext").onclick=()=>{round++;board=Array(9).fill("");over=false;draw()}}else{$("#stage").insertAdjacentHTML("beforeend",'<p style="color:#bce5f5">'+(wins>losses?"CHAMPION!":wins===losses?"DRAW SERIES":"CPU WINS THE SERIES")+'</p><button id="tttAgain">NEW SERIES</button>');$("#tttAgain").onclick=()=>launch("tictactoe")}}
function play(i){if(over||board[i])return;board[i]="X";let r=result(board);if(r){r==="X"?wins++:null;nextRound(r==="X"?"YOU WIN THE ROUND!":"ROUND DRAW");return}let j=ai();board[j]="O";r=result(board);if(r){if(r==="O")losses++;nextRound(r==="O"?"CPU WINS THIS ROUND":"ROUND DRAW")}else draw()}
draw();
});
}

function aim(){
menu("AIM TRAINER: PRECISION LAB","Hit moving targets, build a streak and earn bonus points for small targets. 30 seconds.","START TRAINING",()=>{
let score=0,left=30,streak=0,best=0,timer,area;
function draw(){ $("#stage").innerHTML='<div style="width:min(560px,100%);text-align:center"><div class="extra-hud"><span>SCORE<b id="aimScore">0</b></span><span>TIME<b id="aimTime">30</b></span><span>STREAK<b id="aimStreak">0</b></span><span>BEST<b id="aimBest">0</b></span></div><div id="aimArea" style="height:290px;position:relative;background:radial-gradient(circle,#1b3c50,#091724);border:1px solid #41647a;border-radius:10px;overflow:hidden;cursor:crosshair"></div><p style="color:#a9c8d8">Small targets are worth more. Misses reset your streak.</p></div>';area=$("#aimArea")}
function spawn(){let r=12+Math.random()*18,b=document.createElement("button");b.style.cssText='position:absolute;width:'+(r*2)+'px;height:'+(r*2)+'px;border-radius:50%;border:3px solid #fff;background:radial-gradient(circle at 35% 30%,#fff,#f06a9a 35%,#9c315c);box-shadow:0 0 18px #f06a9a;left:'+Math.random()*(area.clientWidth-r*2)+'px;top:'+Math.random()*(area.clientHeight-r*2)+'px';b.onclick=()=>{if(!b.isConnected)return;score+=Math.round(45/r)+streak*2;streak++;best=Math.max(best,streak);b.remove();spawn();update()};area.appendChild(b);setTimeout(()=>{if(b.isConnected){b.remove();streak=0;update()}},1600)}
function update(){if($("#aimScore")){$("#aimScore").textContent=score;$("#aimStreak").textContent=streak;$("#aimBest").textContent=best}}
draw();for(let i=0;i<4;i++)spawn();area.onclick=e=>{if(e.target===area){streak=0;update()}};timer=setInterval(()=>{left--;$("#aimTime").textContent=left;if(left<=0){clearInterval(timer);$("#stage").innerHTML='<div class="menu"><h3>TRAINING COMPLETE</h3><p>SCORE '+score+' · BEST STREAK '+best+'</p><button id="againAim">TRAIN AGAIN</button></div>';$("#againAim").onclick=()=>launch("aim")}},1000);clean=()=>clearInterval(timer);
});
}

function whack(){
menu("WHACK-A-MOLE: GARDEN MAYHEM","Catch the golden moles for bonus points. Avoid the bombs and keep your combo alive. 30 seconds.","START GARDEN",()=>{
let score=0,left=30,combo=0,best=0,timer,interval,holes=9,active=-1;function draw(){ $("#stage").innerHTML='<div style="width:min(440px,100%);text-align:center"><div class="extra-hud"><span>SCORE<b id="whScore">0</b></span><span>TIME<b id="whTime">30</b></span><span>COMBO<b id="whCombo">x0</b></span></div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">'+Array.from({length:holes},(_,i)=>'<button data-hole="'+i+'" style="height:90px;border-radius:50%;font-size:35px;background:#244b3e;border:4px solid #47775b">'+(i===active?(active===-2?"💣":active===-3?"👑":"🐹"):"🟫")+'</button>').join("")+'</div><p style="color:#a9c8d8">Golden mole = 5 points · Bomb = lose 3 seconds</p></div>';$("#stage").querySelectorAll("[data-hole]").forEach(b=>b.onclick=()=>{let i=+b.dataset.hole;if(i!==active){combo=0;return}if(active===-2){left=Math.max(0,left-3);combo=0}else if(active===-3){score+=5+combo;combo++}else{score+=1+Math.min(combo,5);combo++}active=-1;update()})}
function update(){if($("#whScore")){$("#whScore").textContent=score;$("#whCombo").textContent="x"+combo;$("#whTime").textContent=left}}
function spawn(){let r=Math.random();active=r<.12?-2:r<.25?-3:Math.random()*9|0;draw();setTimeout(()=>{if(active!==-1){active=-1;combo=0;draw()}},850)}
draw();interval=setInterval(spawn,900);timer=setInterval(()=>{left--;update();if(left<=0){clearInterval(timer);clearInterval(interval);$("#stage").innerHTML='<div class="menu"><h3>GARDEN CLOSED</h3><p>SCORE '+score+' · BEST COMBO x'+best+'</p><button id="whAgain">PLAY AGAIN</button></div>';$("#whAgain").onclick=()=>launch("whack")}},1000);clean=()=>{clearInterval(timer);clearInterval(interval)};
});
}

function lights(){
menu("LIGHTS OUT: CIRCUIT PUZZLE","Turn off every light. Each move toggles the chosen tile and its neighbours. Beat 5 increasingly tricky boards.","START PUZZLE",()=>{
let level=1,moves=0,board=[];function fresh(){board=Array.from({length:25},()=>Math.random()<.45?1:0);if(board.every(v=>!v))board[12]=1;moves=0;draw()}
function draw(){ $("#stage").innerHTML='<div style="width:min(390px,100%);text-align:center"><div class="extra-hud"><span>LEVEL<b>'+level+'/5</b></span><span>MOVES<b>'+moves+'</b></span><span>LIGHTS<b>'+board.reduce((a,b)=>a+b,0)+'</b></span></div><div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px">'+board.map((v,i)=>'<button data-light="'+i+'" style="aspect-ratio:1;border-radius:7px;background:'+(v?"#f6cf68":"#21384b")+';box-shadow:'+(v?"0 0 15px #f6cf6877":"none")+';border:1px solid #6c8495"></button>').join("")+'</div><p id="lightMsg" style="color:#b8d7e5">Switch off all the lights.</p><button id="lightReset">NEW BOARD</button></div>';$("#stage").querySelectorAll("[data-light]").forEach(b=>b.onclick=()=>press(+b.dataset.light));$("#lightReset").onclick=fresh}
function press(i){[i,i-5,i+5,i%5?i-1:-1,i%5<4?i+1:-1].forEach(j=>{if(j>=0&&j<25)board[j]^=1});moves++;if(board.every(v=>!v)){if(level===5){$("#lightMsg").textContent="CIRCUIT MASTER! ALL FIVE BOARDS CLEARED."}else{level++;$("#lightMsg").textContent="BOARD CLEARED! NEXT LEVEL…";setTimeout(fresh,700);return}}draw()}
fresh();
});
}

function math(){
menu("MATH RUSH: BRAIN SPRINT","Solve as many as you can in 45 seconds. Difficulty rises as your streak grows. Correct answers build a multiplier.","START SPRINT",()=>{
let score=0,left=45,streak=0,a,b,op,answer,timer;function next(){let d=Math.min(3,1+(streak/5|0)),ops=d===1?["+","-"]:d===2?["+","-","×"]:["+","-","×","÷"];op=ops[Math.random()*ops.length|0];a=1+Math.random()*(d*9)|0;b=1+Math.random()*(d*8)|0;if(op==="-")if(b>a)[a,b]=[b,a];if(op==="÷"){a*=b}answer=op==="+"?a+b:op==="-"?a-b:op==="×"?a*b:a/b;draw()}
function draw(){$("#stage").innerHTML='<div style="width:min(440px,100%);text-align:center"><div class="extra-hud"><span>SCORE<b>'+score+'</b></span><span>TIME<b>'+left+'</b></span><span>STREAK<b>'+streak+'</b></span></div><h2 style="font-size:42px;color:#8edbff">'+a+' '+op+' '+b+' = ?</h2><input id="mathAnswer" inputmode="numeric" placeholder="Your answer" style="font-size:22px;text-align:center;padding:12px;width:180px"><p id="mathMsg" style="color:#b8d7e5">Press Enter to submit</p></div>';let el=$("#mathAnswer");el.focus();el.onkeydown=e=>{if(e.key==="Enter"){if(+el.value===answer){streak++;score+=10+Math.min(20,streak*2);tone(720,.07);next()}else{streak=0;$("#mathMsg").textContent="Not quite — try again."}}}}
next();timer=setInterval(()=>{left--;let h=$("#stage .extra-hud span:nth-child(2) b");if(h)h.textContent=left;if(left<=0){clearInterval(timer);$("#stage").innerHTML='<div class="menu"><h3>SPRINT COMPLETE</h3><p>SCORE '+score+' · BEST STREAK '+streak+'</p><button id="mathAgain">RUN IT BACK</button></div>';$("#mathAgain").onclick=()=>launch("math")}},1000);clean=()=>clearInterval(timer);
});
}

function coin(){
menu("COIN FLIP ARENA: STREAK MODE","Call heads or tails. Build a streak, earn coins and try to beat your best run. Three lives.","ENTER ARENA",()=>{
let coins=0,streak=0,lives=3,round=0,best=+(localStorage.getItem("nx-coin-best")||0);function draw(msg="Call it!"){ $("#stage").innerHTML='<div style="width:min(430px,100%);text-align:center"><div class="extra-hud"><span>COINS<b>'+coins+'</b></span><span>STREAK<b>'+streak+'</b></span><span>LIVES<b>'+"♥".repeat(lives)+'</b></span><span>BEST<b>'+best+'</b></span></div><div style="font-size:76px;margin:20px">🪙</div><h3 style="color:#d8eefa">'+msg+'</h3><div style="display:flex;justify-content:center;gap:12px"><button data-call="Heads">HEADS</button><button data-call="Tails">TAILS</button></div><p style="color:#a7c3d3">Every 5 correct calls gives a bonus life.</p></div>';$("#stage").querySelectorAll("[data-call]").forEach(b=>b.onclick=()=>flip(b.dataset.call))}
function flip(call){let result=Math.random()<.5?"Heads":"Tails",ok=call===result;round++;if(ok){streak++;coins+=10+streak*2;best=Math.max(best,streak);localStorage.setItem("nx-coin-best",best);if(streak%5===0)lives=Math.min(5,lives+1)}else{streak=0;lives--}if(lives<=0){draw("OUT OF LUCK · "+result.toUpperCase());$("#stage").insertAdjacentHTML("beforeend",'<button id="coinAgain">PLAY AGAIN</button>');$("#coinAgain").onclick=()=>launch("coin")}else{draw((ok?"CORRECT! ":"WRONG! ")+result.toUpperCase())}}
draw();
});
}

function dodge(){
menu("METEOR DODGE: DEEP SPACE","Survive the meteor field, collect shield cells and dodge the red asteroids. Move with A/D or arrows. SPACE gives a short dash.","START SURVIVAL",()=>{
const c=canvas(600,380),g=c.getContext("2d");let x=285,objs=[],keys={},score=0,hp=3,shield=0,dash=0,spawn=0,last=0,raf,alive=true;
function key(e){keys[e.key.toLowerCase()]=e.type==="keydown";if(e.code==="Space"&&e.type==="keydown"){e.preventDefault();dash=.35}}window.addEventListener("keydown",key);window.addEventListener("keyup",key);
function frame(t){if(!alive)return;let dt=Math.min(.04,(t-last)/1000||0);last=t;score+=dt*10;shield=Math.max(0,shield-dt);dash=Math.max(0,dash-dt);if(keys.arrowleft||keys.a)x-=300*dt*(dash>0?1.7:1);if(keys.arrowright||keys.d)x+=300*dt*(dash>0?1.7:1);x=Math.max(18,Math.min(582,x));spawn+=dt;if(spawn>.35){spawn=0;let good=Math.random()<.13;objs.push({x:20+Math.random()*560,y:-20,r:good?9:10+Math.random()*10,v:good?150:180+Math.random()*120,good})}objs.forEach(o=>{o.y+=o.v*dt;if(o.y>330&&o.y<365&&Math.abs(o.x-x)<o.r+14){o.hit=true;if(o.good){shield=3;score+=50}else if(shield<=0){hp--;shield=1.2;if(hp<=0)alive=false}}});objs=objs.filter(o=>!o.hit&&o.y<400);
g.fillStyle="#080f24";g.fillRect(0,0,600,380);for(let i=0;i<60;i++){g.fillStyle="#ffffff55";g.fillRect(i*73%600,(i*41+score*2)%380,2,2)}objs.forEach(o=>{g.fillStyle=o.good?"#6cecff":"#e76b7d";g.beginPath();g.arc(o.x,o.y,o.r,0,7);g.fill()});g.fillStyle=shield>0?"#9df4ff":"#c3a3ff";g.beginPath();g.moveTo(x,320);g.lineTo(x-15,350);g.lineTo(x+15,350);g.closePath();g.fill();g.fillStyle="white";g.font="bold 16px sans-serif";g.fillText("SCORE "+Math.floor(score)+"   HULL "+"♥".repeat(hp)+"   SHIELD "+(shield>0?"ON":"OFF"),14,22);
if(!alive){g.fillStyle="#07111ddd";g.fillRect(0,0,600,380);g.textAlign="center";g.fillStyle="#ff9aa8";g.font="bold 30px sans-serif";g.fillText("SHIP DESTROYED",300,180);g.fillStyle="white";g.font="18px sans-serif";g.fillText("SURVIVAL SCORE "+Math.floor(score),300,215);g.textAlign="left";return}raf=requestAnimationFrame(frame)}
raf=requestAnimationFrame(frame);clean=()=>{alive=false, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();cancelAnimationFrame(raf);window.removeEventListener("keydown",key);window.removeEventListener("keyup",key)};
});
}

function color(){
menu("COLOR MEMORY: NEON PATTERN","Repeat the sequence. It gets faster and longer every round. One mistake ends the run.","START MEMORY",()=>{
let seq=[],pos=0,level=0,busy=false,colors=["#f05c77","#4b9fe5","#e7c24f","#4fbd8c"],names=["RED","BLUE","YELLOW","GREEN"],timer=null;
function draw(msg){$("#stage").innerHTML='<div style="width:min(420px,100%);text-align:center"><div class="extra-hud"><span>LEVEL<b>'+level+'</b></span><span>SEQUENCE<b>'+seq.length+'</b></span></div><h3 style="color:#d5eaf5">'+msg+'</h3><div style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px">'+colors.map((c,i)=>'<button data-color="'+i+'" style="height:110px;border-radius:12px;background:'+c+';border:3px solid #ffffff44;filter:brightness(.85)"></button>').join("")+'</div><p style="color:#9eb8c6">Watch first, then repeat the exact order.</p></div>';$("#stage").querySelectorAll("[data-color]").forEach(b=>b.onclick=()=>pick(+b.dataset.color))}
function flash(){busy=true;draw("WATCH THE PATTERN");let i=0;timer=setInterval(()=>{let b=$("#stage").querySelector('[data-color="'+seq[i]+'"]');if(b)b.style.filter="brightness(1.7)";setTimeout(()=>{if(b)b.style.filter="brightness(.85)"},170);i++;if(i>=seq.length){clearInterval(timer);busy=false;pos=0;draw("YOUR TURN")}},Math.max(260,620-level*18));clean=()=>clearInterval(timer)}
function next(){level++;seq.push(Math.random()*4|0);flash()}
function pick(n){if(busy)return;if(n!==seq[pos]){busy=true;draw("GAME OVER · LEVEL "+level);$("#stage").insertAdjacentHTML("beforeend",'<button id="colorAgain">TRY AGAIN</button>');$("#colorAgain").onclick=()=>{seq=[];level=0;next()};return}pos++;if(pos===seq.length){busy=true;draw("PERFECT!");setTimeout(next,500)}}
next();clean=()=>clearInterval(timer);
});
}

function flappy(){
menu("NEON FLAP: SKYLINE","Fly through moving gates, collect energy rings and chase a medal score. Click, tap or press SPACE to flap.","START RUN",()=>{
const c=canvas(560,380),g=c.getContext("2d");let bird={y:180,v:0},pipes=[],rings=[],score=0,dead=false,raf,last=0,spawn=0,boost=0,keys={};
function flap(){if(!dead)bird.v=-6.1}function key(e){if(e.code==="Space"){e.preventDefault();flap()}}c.onclick=flap;window.addEventListener("keydown",key);
function frame(t){if(dead)return;let dt=Math.min(.04,(t-last)/1000||0);last=t;spawn+=dt;if(spawn>1.45){spawn=0;let gap=115+Math.random()*65,top=40+Math.random()*180;pipes.push({x:570,top,gap,passed:false,move:Math.random()<.5?1:0,phase:Math.random()*6});if(Math.random()<.7)rings.push({x:590,y:top+gap/2})}bird.v+=17*dt;bird.y+=bird.v*60*dt;pipes.forEach(p=>{p.x-=190*dt;if(p.move)p.top+=Math.sin(t/500+p.phase)*.55;if(!p.passed&&p.x+58<95){p.passed=true;score++;tone(650,.04)}if(95>p.x-8&&95<p.x+66&&(bird.y<p.top||bird.y+22>p.top+p.gap))dead=true});rings.forEach(r=>{r.x-=190*dt;if(Math.hypot(r.x-95,r.y-bird.y)<20){r.hit=true;score+=2;boost=.4}});rings=rings.filter(r=>!r.hit&&r.x>-20);pipes=pipes.filter(p=>p.x>-80);if(bird.y<0||bird.y>360)dead=true, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();
g.fillStyle="#07192c";g.fillRect(0,0,560,380);for(let i=0;i<45;i++){g.fillStyle="#ffffff55";g.fillRect(i*97%560,(i*53-t*0.02)%360,2,2)}pipes.forEach(p=>{g.fillStyle="#35c9a9";g.fillRect(p.x,0,58,p.top);g.fillRect(p.x,p.top+p.gap,58,380);g.fillStyle="#a5ffe9";g.fillRect(p.x-4,p.top-12,66,12);g.fillRect(p.x-4,p.top+p.gap,66,12)});rings.forEach(r=>{g.strokeStyle="#ffe28a";g.lineWidth=4;g.beginPath();g.arc(r.x,r.y,9,0,7);g.stroke()});g.fillStyle=boost>0?"#fff":"#ffd36a";g.beginPath();g.arc(95,bird.y,12,0,7);g.fill();g.fillStyle="#fff";g.font="bold 17px sans-serif";g.fillText("SCORE "+score+"   BEST MEDAL "+(score>=20?"GOLD":score>=10?"SILVER":"BRONZE"),14,25);
if(dead){g.fillStyle="#07111ddd";g.fillRect(0,0,560,380);g.textAlign="center";g.fillStyle="#ff9aa8";g.font="bold 29px sans-serif";g.fillText("RUN OVER · "+score,280,185);g.fillStyle="white";g.font="16px sans-serif";g.fillText(score>=20?"GOLD MEDAL!":score>=10?"SILVER MEDAL":"KEEP PRACTISING",280,218);g.textAlign="left";return}raf=requestAnimationFrame(frame)}
raf=requestAnimationFrame(frame);clean=()=>{dead=true, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();cancelAnimationFrame(raf);window.removeEventListener("keydown",key);c.onclick=null};
});
}

function invaders(){
menu("SPACE INVADERS: LAST ORBIT","Five enemy formations, enemy fire, reinforced aliens and two smart bombs. Move ← → / A D · SPACE fires · SHIFT bomb.","DEFEND EARTH",()=>{
const c=canvas(600,380),g=c.getContext("2d");let px=280,shots=[],enemyShots=[],aliens=[],keys={},score=0,lives=3,wave=1,raf,alive=true,last=0,fire=0,bombs=2;
function form(){aliens=Array.from({length:30+wave*5},(_,i)=>({x:35+i%10*55,y:45+(i/10|0)*36,hp:wave>=3&&i%7===0?2:1,alive:true}))}
function key(e){keys[e.key.toLowerCase()]=e.type==="keydown";if(e.code==="Space")e.preventDefault();if(e.key==="Shift"&&e.type==="keydown"&&bombs>0){bombs--;aliens.forEach(a=>{if(a.alive&&a.y>100){a.alive=false, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();score+=10}})}}
window.addEventListener("keydown",key);window.addEventListener("keyup",key);
function frame(t){if(!alive)return;let dt=Math.min(.04,(t-last)/1000||0);last=t;fire-=dt;if(keys.arrowleft||keys.a)px-=310*dt;if(keys.arrowright||keys.d)px+=310*dt;px=Math.max(5,Math.min(557,px));if(keys[" "]&&fire<=0){shots.push({x:px+18,y:315});fire=.22}
let living=aliens.filter(a=>a.alive);living.forEach(a=>{a.x+=Math.sin(t/850)*(35+wave*5)*dt;a.y+=Math.sin(t/500+a.x)*2*dt;if(a.y>300)alive=false});if(living.length&&Math.random()<dt*(.25+wave*.12)){let a=living[Math.random()*living.length|0];enemyShots.push({x:a.x+13,y:a.y+15})}
shots.forEach(s=>{s.y-=460*dt;for(let a of aliens)if(a.alive&&s.x>a.x-4&&s.x<a.x+28&&s.y>a.y-5&&s.y<a.y+22){s.dead=true, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();if(--a.hp<=0){a.alive=false, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();score+=10+wave*2}break}});shots=shots.filter(s=>!s.dead&&s.y>-10);enemyShots.forEach(s=>{s.y+=250*dt;if(s.y>300&&s.y<337&&Math.abs(s.x-px-18)<24){s.dead=true, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();lives--;if(lives<=0)alive=false}});enemyShots=enemyShots.filter(s=>!s.dead&&s.y<390);
if(!living.length){if(wave===5)alive=false, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();else{wave++;form();shots=[];enemyShots=[]}}
g.fillStyle="#070e22";g.fillRect(0,0,600,380);for(let i=0;i<45;i++){g.fillStyle="#ffffff55";g.fillRect(i*71%600,i*43%360,2,2)}aliens.forEach(a=>{if(a.alive){g.fillStyle=a.hp>1?"#ffb96e":"#81edb0";g.font="24px sans-serif";g.fillText(a.hp>1?"◆":"▣",a.x,a.y+20)}});g.fillStyle="#74d9ff";g.fillRect(px,325,38,12);g.fillStyle="#ffe28a";shots.forEach(s=>g.fillRect(s.x,s.y,4,12));g.fillStyle="#ff8d9f";enemyShots.forEach(s=>g.fillRect(s.x,s.y,4,10));g.fillStyle="white";g.font="bold 15px sans-serif";g.fillText("SCORE "+score+"   SHIELDS "+"♥".repeat(lives)+"   WAVE "+wave+"/5   BOMBS "+bombs,14,22);
if(!alive){g.fillStyle="#07111ddd";g.fillRect(0,0,600,380);g.textAlign="center";g.fillStyle(lives>0?"#9af4c8":"#ff9aa8");g.font="bold 30px sans-serif";g.fillText(lives>0?"EARTH SAVED!":"BASE OVERRUN",300,180);g.fillStyle="white";g.font="18px sans-serif";g.fillText("SCORE "+score+" · WAVE "+wave,300,215);g.textAlign="left";return}raf=requestAnimationFrame(frame)}
form();raf=requestAnimationFrame(frame);clean=()=>{alive=false, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();cancelAnimationFrame(raf);window.removeEventListener("keydown",key);window.removeEventListener("keyup",key)};
});
}

function runner(){
menu("CYBER RUNNER: NEON OVERDRIVE","Jump, double-jump, slide under barriers and collect data chips. SPACE/↑ jump · ↓ slide.","START RUN",()=>{
const c=canvas(600,340),g=c.getContext("2d");let y=245,vy=0,obs=[],chips=[],score=0,dist=0,raf,dead=false,last=0,spawn=0,slide=0,air=true,keys={},speed=260;
function jump(){if(y>=244){vy=-520;air=true}else if(air){vy=-440;air=false}}
function key(e){keys[e.key.toLowerCase()]=e.type==="keydown";if(e.code==="Space"&&e.type==="keydown"){e.preventDefault();jump()}}window.addEventListener("keydown",key);window.addEventListener("keyup",key);c.addEventListener("click",jump);
function frame(t){if(dead)return;let dt=Math.min(.04,(t-last)/1000||0);last=t;dist+=speed*dt/10;speed=Math.min(470,260+dist*.08);slide=Math.max(0,slide-dt);if(keys.arrowdown||keys.s)slide=.24;if((keys.arrowup||keys.w)&&y>=244)jump();vy+=1450*dt;y+=vy*dt;if(y>245){y=245;vy=0;air=true}
spawn+=dt;if(spawn>Math.max(.55,1.2-dist/1700)){spawn=0;let type=Math.random()<.3?"overhead":Math.random()<.5?"tall":"low";obs.push({x:620,w:type==="overhead"?65:28,h:type==="tall"?62:30,type})}if(Math.random()<dt*.8)chips.push({x:620,y:145+Math.random()*80});
obs.forEach(o=>{o.x-=speed*dt;let py=slide>0?258:y,ph=slide>0?14:28;if(o.x<100&&o.x+o.w>70&&py+ph>275-o.h&&py<275)dead=true});chips.forEach(o=>{o.x-=speed*dt;if(Math.hypot(o.x-85,o.y-y-12)<26){o.hit=true;score+=25;tone(880,.05)}});chips=chips.filter(o=>!o.hit&&o.x>-20);obs=obs.filter(o=>o.x>-100);
g.fillStyle="#0a1429";g.fillRect(0,0,600,340);g.fillStyle="#193c4e";g.fillRect(0,275,600,65);obs.forEach(o=>{g.fillStyle=o.type==="overhead"?"#ba8bff":"#ff788f";g.fillRect(o.x,o.type==="overhead"?205:275-o.h,o.w,o.h)});chips.forEach(o=>{g.fillStyle="#79eaff";g.beginPath();g.arc(o.x,o.y,7,0,7);g.fill()});g.fillStyle="#72dfff";g.fillRect(75,slide>0?258:y,30,slide>0?14:28);g.fillStyle="white";g.font="bold 15px sans-serif";g.fillText("DISTANCE "+Math.floor(dist)+"m   SCORE "+score,14,22);
if(dead){g.fillStyle="#07111ddd";g.fillRect(0,0,600,340);g.textAlign="center";g.fillStyle="#ff9aaa";g.font="bold 30px sans-serif";g.fillText("SYSTEM CRASH",300,160);g.fillStyle="white";g.font="18px sans-serif";g.fillText("DISTANCE "+Math.floor(dist)+"m · SCORE "+score,300,195);g.textAlign="left";return}raf=requestAnimationFrame(frame)}
raf=requestAnimationFrame(frame);clean=()=>{dead=true, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();cancelAnimationFrame(raf);window.removeEventListener("keydown",key);window.removeEventListener("keyup",key);c.removeEventListener("click",jump)};
});
}

function stack(){
menu("PERFECT STACK: SKYLINE","Drop moving platforms, keep as much width as possible and build a tower through three zones. Click or SPACE to drop.","BUILD SKYLINE",()=>{
const c=canvas(560,380),g=c.getContext("2d");let blocks=[{x:190,w:180,y:340}],moving={x:0,w:180,y:310,dir:1,speed:2.5},score=0,combo=0,raf,dead=false,keys={},zone=1;
function drop(){if(dead)return;let p=blocks[blocks.length-1],left=Math.max(p.x,moving.x),right=Math.min(p.x+p.w,moving.x+moving.w),w=right-left;if(w<10){dead=true, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();return}let perfect=Math.abs(left-p.x)<5&&Math.abs(w-p.w)<8;combo=perfect?combo+1:0;score+=perfect?3+combo:1;blocks.push({x:left,w,y:moving.y});if(blocks.length%8===0){zone++;moving.speed+=.6}moving={x:moving.x<280?0:560-w,w,y:moving.y-34,dir:moving.x<280?1:-1,speed:moving.speed};if(blocks.length>8){blocks.shift();blocks.forEach(b=>b.y+=34);moving.y+=34}}
function key(e){if(e.code==="Space"&&e.type==="keydown"){e.preventDefault();drop()}}window.addEventListener("keydown",key);c.addEventListener("click",drop);
function frame(){g.fillStyle="#0a1828";g.fillRect(0,0,560,380);for(let i=0;i<30;i++){g.fillStyle="#ffffff30";g.fillRect(i*67%560,i*43%300,2,2)}blocks.forEach((b,i)=>{g.fillStyle=["#54c5d8","#6599e8","#9a83db","#e18ab0"][i%4];g.fillRect(b.x,b.y,b.w,34)});if(!dead){moving.x+=moving.dir*moving.speed;if(moving.x<0||moving.x+moving.w>560)moving.dir*=-1;g.fillStyle="#ffe08a";g.fillRect(moving.x,moving.y,moving.w,34)}g.fillStyle="white";g.font="bold 16px sans-serif";g.fillText("FLOORS "+score+"   PERFECT COMBO x"+combo+"   ZONE "+zone,14,23);if(dead){g.fillStyle="#07111ddd";g.fillRect(0,0,560,380);g.textAlign="center";g.fillStyle="#ff9aa8";g.font="bold 30px sans-serif";g.fillText("TOWER TOPPLED",280,180);g.fillStyle="white";g.font="18px sans-serif";g.fillText("FLOORS BUILT "+score,280,215);g.textAlign="left";return}raf=requestAnimationFrame(frame)}
raf=requestAnimationFrame(frame);clean=()=>{dead=true, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();cancelAnimationFrame(raf);window.removeEventListener("keydown",key);c.removeEventListener("click",drop)};
});
}

function rps(){
menu("ROCK PAPER SCISSORS: RIVAL LADDER","Climb the rival ladder. Each opponent gets smarter. First to three wins each match; win all three matches to become champion.","ENTER LADDER",()=>{
let match=1,you=0,cpu=0,overall=0;const moves=["ROCK","PAPER","SCISSORS"],icons=["✊","✋","✌️"];function draw(msg="Choose your move"){ $("#stage").innerHTML='<div style="width:min(430px,100%);text-align:center"><div class="extra-hud"><span>MATCH<b>'+match+'/3</b></span><span>YOU<b>'+you+'</b></span><span>RIVAL<b>'+cpu+'</b></span><span>WINS<b>'+overall+'</b></span></div><h3 style="color:#d7eaf5">'+msg+'</h3><div style="display:flex;gap:12px;justify-content:center">'+icons.map((v,i)=>'<button data-rps="'+i+'" style="font-size:38px;padding:14px">'+v+'</button>').join("")+'</div><p style="color:#a7c3d3">Opponent: '+["Rookie","Challenger","Champion"][match-1]+'</p></div>';$("#stage").querySelectorAll("[data-rps]").forEach(b=>b.onclick=()=>play(+b.dataset.rps))}
function play(n){let r=Math.random()*3|0;if(match===3&&Math.random()<.25)r=(n+2)%3;let result=(n-r+3)%3;if(result===1)you++;else if(result===2)cpu++;if(you===3||cpu===3){if(you===3)overall++;let msg=you===3?"MATCH WON! "+moves[n]+" BEATS "+moves[r]:"MATCH LOST · "+moves[r]+" BEATS "+moves[n];if(match===3){draw(msg);$("#stage").insertAdjacentHTML("beforeend",'<p style="color:#d8eefa">'+(overall===3?"LADDER CHAMPION!":"LADDER COMPLETE · "+overall+"/3 MATCHES WON")+'</p><button id="rpsAgain">NEW LADDER</button>');$("#rpsAgain").onclick=()=>launch("rps")}else{draw(msg);$("#stage").insertAdjacentHTML("beforeend",'<button id="rpsNext">NEXT RIVAL</button>');$("#rpsNext").onclick=()=>{match++;you=0;cpu=0;draw()}}}else draw((result===1?"ROUND WON · ":result===2?"ROUND LOST · ":"DRAW · ")+moves[n]+" vs "+moves[r])}
draw();
});
}

function typing(){
menu("TYPING BLITZ: WORD STORM","Type falling words before they reach the bottom. Longer words are worth more. 45 seconds.","START WORD STORM",()=>{
const c=canvas(560,330),g=c.getContext("2d");let words=["galaxy","rocket","pixel","arcade","dragon","thunder","planet","wizard","shadow","velocity","crystal","machine","horizon","nebula"],falling=[],score=0,left=45,typed="",spawn=0,last=0,raf,alive=true,level=1;
$("#stage").insertAdjacentHTML("beforeend",'<div style="width:min(560px,100%);text-align:center"><div class="extra-hud"><span>SCORE<b id="tyScore">0</b></span><span>TIME<b id="tyTime">45</b></span><span>LEVEL<b id="tyLevel">1</b></span></div><input id="tyInput" autocomplete="off" spellcheck="false" placeholder="Type a falling word and press Enter" style="width:100%;padding:12px;background:#142b3c;color:white;border:1px solid #5b8297;border-radius:8px;margin:8px 0"></div>');
const inp=$("#tyInput");inp.onkeydown=e=>{if(e.key==="Enter"){let i=falling.findIndex(w=>w.text===inp.value.trim().toLowerCase());if(i>=0){score+=falling[i].text.length*10;falling.splice(i,1);tone(760,.06)}else score=Math.max(0,score-5);inp.value="";$("#tyScore").textContent=score}};
function frame(t){if(!alive)return;let dt=Math.min(.04,(t-last)/1000||0);last=t;spawn+=dt;if(spawn>Math.max(.5,1.4-level*.08)){spawn=0;falling.push({text:words[Math.random()*words.length|0],x:20+Math.random()*350,y:-15,speed:30+level*7})}falling.forEach(w=>w.y+=w.speed*dt);if(falling.some(w=>w.y>285))alive=false, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();level=1+Math.floor(score/100);g.fillStyle="#091a2b";g.fillRect(0,0,560,330);falling.forEach(w=>{g.fillStyle="#8bdcff";g.font="bold 17px monospace";g.fillText(w.text,w.x,w.y)});g.fillStyle="white";g.font="14px sans-serif";g.fillText("WORDS INCOMING · LEVEL "+level,14,20);$("#tyScore").textContent=score;$("#tyLevel").textContent=level;if(!alive){g.fillStyle="#07111ddd";g.fillRect(0,0,560,330);g.fillStyle="#ff9aa8";g.font="bold 28px sans-serif";g.fillText("WORD STORM OVER",165,160);g.fillStyle="white";g.font="18px sans-serif";g.fillText("FINAL SCORE "+score,210,195);return}raf=requestAnimationFrame(frame)}
let timer=setInterval(()=>{left--;$("#tyTime").textContent=left;if(left<=0)alive=false},1000);raf=requestAnimationFrame(frame);clean=()=>{alive=false, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();clearInterval(timer);cancelAnimationFrame(raf)};
});
}

function higher(){
menu("HIGHER OR LOWER: CARD COUNT","Guess the next card. Build a streak and earn a shield for every five correct guesses. Aces are high.","DEAL THE CARDS",()=>{
let current=1+Math.random()*13|0,streak=0,best=0,shields=2,round=0;const names=["","2","3","4","5","6","7","8","9","10","J","Q","K","A"];function draw(msg="Will the next card be higher or lower?"){ $("#stage").innerHTML='<div style="width:min(420px,100%);text-align:center"><div class="extra-hud"><span>STREAK<b>'+streak+'</b></span><span>BEST<b>'+best+'</b></span><span>SHIELDS<b>'+shields+'</b></span></div><div style="font-size:76px;background:#e8edf2;color:#152637;border-radius:12px;width:130px;margin:18px auto;padding:18px">'+names[current]+'</div><h3 style="color:#d7eaf5">'+msg+'</h3><button data-high="1">HIGHER ▲</button> <button data-high="-1">LOWER ▼</button></div>';$("#stage").querySelectorAll("[data-high]").forEach(b=>b.onclick=()=>guess(+b.dataset.high))}
function guess(dir){let next=1+Math.random()*13|0,ok=(dir===1&&next>current)||(dir===-1&&next<current)||next===current;if(ok){streak++;best=Math.max(best,streak);if(streak%5===0)shields++}else if(shields>0)shields--;else{draw("BUST! STREAK ENDED AT "+streak);$("#stage").insertAdjacentHTML("beforeend",'<button id="higherAgain">DEAL AGAIN</button>');$("#higherAgain").onclick=()=>launch("higher");return}current=next;round++;draw((ok?"CORRECT! ":"WRONG — SHIELD USED. ")+names[next])}
draw();
});
}

function simon(){
menu("SIMON SEQUENCE: MEMORY CORE","Repeat the flashing pattern. It speeds up as you progress. Reach level 15 to master the core.","START SEQUENCE",()=>{
let seq=[],pos=0,level=0,busy=false,colors=["#e85d75","#4d9fe0","#e8c34f","#54b88a"],timer=null;
function draw(msg){$("#stage").innerHTML='<div style="text-align:center;width:min(420px,100%)"><div class="extra-hud"><span>LEVEL<b>'+level+'</b></span><span>BEST<b>'+Math.max(level,+(localStorage.getItem("nx-simon-best")||0))+'</b></span></div><h3 style="color:#d2eaf5">'+msg+'</h3><div style="display:grid;grid-template-columns:repeat(2,120px);gap:10px;justify-content:center">'+colors.map((c,i)=>'<button data-simon="'+i+'" style="height:105px;border-radius:12px;background:'+c+';border:3px solid #ffffff44;filter:brightness(.85)"></button>').join("")+'</div><p style="color:#9eb8c6">Watch, then repeat the exact sequence.</p></div>';$("#stage").querySelectorAll("[data-simon]").forEach(b=>b.onclick=()=>pick(+b.dataset.simon))}
function show(){busy=true;draw("WATCH THE PATTERN");let i=0;timer=setInterval(()=>{let b=$("#stage").querySelector('[data-simon="'+seq[i]+'"]');if(b)b.style.filter="brightness(1.9)";setTimeout(()=>{if(b)b.style.filter="brightness(.85)"},170);i++;if(i>=seq.length){clearInterval(timer);busy=false;pos=0;draw("YOUR TURN")}},Math.max(230,600-level*20));clean=()=>clearInterval(timer)}
function next(){level++;seq.push(Math.random()*4|0);if(level>15){localStorage.setItem("nx-simon-best",15);draw("MEMORY CORE MASTERED!");return}show()}
function pick(n){if(busy)return;if(n!==seq[pos]){busy=true;localStorage.setItem("nx-simon-best",Math.max(level-1,+(localStorage.getItem("nx-simon-best")||0)));draw("CORE RESET · REACHED LEVEL "+level);$("#stage").insertAdjacentHTML("beforeend",'<button id="simonAgain">REBOOT CORE</button>');$("#simonAgain").onclick=()=>{seq=[];level=0;next()};return}pos++;if(pos===seq.length){busy=true;draw("PERFECT!");setTimeout(next,500)}}
next();clean=()=>clearInterval(timer);
});
}

function defender(){
menu("PIXEL DEFENDER: BASE COMMAND","Move around the arena, aim with your mouse and shoot incoming drones. WASD/arrows move · Click/SPACE fires. Survive five waves.","DEFEND THE BASE",()=>{
const c=canvas(600,380),g=c.getContext("2d");let p={x:300,y:300,hp:100},enemies=[],bullets=[],keys={},score=0,wave=1,fire=0,raf,alive=true,last=0,mouse={x:300,y:100},between=0;
function kd(e){keys[e.key.toLowerCase()]=true;if(e.code==="Space")e.preventDefault()}function ku(e){keys[e.key.toLowerCase()]=false}function aim(e){let r=c.getBoundingClientRect();mouse={x:(e.clientX-r.left)*600/r.width,y:(e.clientY-r.top)*380/r.height}}function shoot(){let a=Math.atan2(mouse.y-p.y,mouse.x-p.x);bullets.push({x:p.x,y:p.y,vx:Math.cos(a)*480,vy:Math.sin(a)*480})}
window.addEventListener("keydown",kd);window.addEventListener("keyup",ku);c.addEventListener("mousemove",aim);c.addEventListener("click",shoot);
function frame(t){if(!alive)return;let dt=Math.min(.04,(t-last)/1000||0);last=t;let dx=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0),dy=(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0),len=Math.hypot(dx,dy)||1;p.x=Math.max(15,Math.min(585,p.x+dx/len*230*dt));p.y=Math.max(50,Math.min(350,p.y+dy/len*230*dt));fire-=dt;if((keys[" "]||keys.enter)&&fire<=0){shoot();fire=.18}
if(enemies.length<6+wave*2&&Math.random()<dt*(.8+wave*.3))enemies.push({x:Math.random()<.5?-10:610,y:60+Math.random()*260,hp:wave>=3?2:1,speed:45+wave*8,tank:Math.random()<.2});enemies.forEach(e=>{let a=Math.atan2(p.y-e.y,p.x-e.x);e.x+=Math.cos(a)*e.speed*dt;e.y+=Math.sin(a)*e.speed*dt;if(Math.hypot(p.x-e.x,p.y-e.y)<22){e.hit=true;p.hp-=e.tank?18:10}});bullets.forEach(b=>{b.x+=b.vx*dt;b.y+=b.vy*dt;enemies.forEach(e=>{if(!e.hit&&Math.hypot(b.x-e.x,b.y-e.y)<18){e.hp--;b.dead=true, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();if(e.hp<=0){e.hit=true;score+=10}}})});bullets=bullets.filter(b=>!b.dead&&b.x>-10&&b.x<610&&b.y>-10&&b.y<390);enemies=enemies.filter(e=>!e.hit);
if(enemies.length===0){between+=dt;if(between>3){if(wave===5)alive=false, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();else{wave++;between=0}}}if(p.hp<=0)alive=false, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();
g.fillStyle="#081b20";g.fillRect(0,0,600,380);for(let i=0;i<24;i++){g.strokeStyle="#ffffff12";g.beginPath();g.moveTo(i*25,0);g.lineTo(i*25,380);g.stroke()}g.fillStyle="#346d66";g.fillRect(270,15,60,35);enemies.forEach(e=>{g.fillStyle=e.tank?"#d39bff":"#ff838e";g.beginPath();g.arc(e.x,e.y,e.tank?15:10,0,7);g.fill()});bullets.forEach(b=>{g.fillStyle="#ffe18b";g.beginPath();g.arc(b.x,b.y,4,0,7);g.fill()});g.save();g.translate(p.x,p.y);g.rotate(Math.atan2(mouse.y-p.y,mouse.x-p.x));g.fillStyle="#79dfff";g.fillRect(-10,-10,24,20);g.fillStyle="#eafaff";g.fillRect(4,-3,19,6);g.restore();g.fillStyle="white";g.font="bold 15px sans-serif";g.fillText("BASE HP "+Math.max(0,p.hp)+"%   SCORE "+score+"   WAVE "+wave+"/5",14,22);
if(!alive){g.fillStyle="#07111ddd";g.fillRect(0,0,600,380);g.textAlign="center";g.fillStyle(p.hp>0?"#9af4c8":"#ff9aa8");g.font="bold 30px sans-serif";g.fillText(p.hp>0?"SECTOR SECURED":"BASE OVERRUN",300,180);g.fillStyle="white";g.font="18px sans-serif";g.fillText("SCORE "+score+" · WAVE "+wave,300,215);g.textAlign="left";return}raf=requestAnimationFrame(frame)}
raf=requestAnimationFrame(frame);clean=()=>{alive=false, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();cancelAnimationFrame(raf);window.removeEventListener("keydown",kd);window.removeEventListener("keyup",ku);c.removeEventListener("mousemove",aim);c.removeEventListener("click",shoot)};
});
}

function sudoku(){
menu("MINI SUDOKU: DAILY GRID","Solve a 4×4 Sudoku. Every row, column and 2×2 box must contain 1–4 once.","START PUZZLE",()=>{
const solution=[1,2,3,4,3,4,1,2,2,1,4,3,4,3,2,1],givens=[0,2,5,7,8,10,13,15],board=solution.map((v,i)=>givens.includes(i)?v:0);let mistakes=0;
function draw(){ $("#stage").innerHTML='<div style="width:min(350px,100%);text-align:center"><p style="color:#c6e4f2">Mistakes: <b>'+mistakes+'</b> / 3</p><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:3px;background:#8ba3b4;padding:3px;border-radius:6px">'+board.map((v,i)=>'<select data-sud="'+i+'" '+(givens.includes(i)?"disabled":"")+' style="height:64px;text-align:center;font-size:23px;background:'+(givens.includes(i)?"#526a7c":"#1c3949")+';color:white;border:1px solid #648397"><option value="">·</option>'+[1,2,3,4].map(n=>'<option '+(v===n?"selected":"")+' value="'+n+'">'+n+'</option>').join("")+'</select>').join("")+'</div><p id="sudStatus" style="color:#b8d7e5"></p><button id="sudCheck">CHECK GRID</button> <button id="sudReset">RESET</button></div>';$("#stage").querySelectorAll("[data-sud]").forEach(el=>el.onchange=()=>board[+el.dataset.sud]=+el.value);$("#sudCheck").onclick=()=>{let wrong=board.filter((v,i)=>v&&v!==solution[i]).length;mistakes+=wrong?1:0;$("#sudStatus").textContent=wrong?"There are "+wrong+" incorrect cells.":board.every(Boolean)?"PUZZLE SOLVED!":"So far, all filled numbers are correct.";if(board.every((v,i)=>v===solution[i]))tone(880,.2)};$("#sudReset").onclick=()=>{for(let i=0;i<16;i++)if(!givens.includes(i))board[i]=0;mistakes=0;draw()}}
draw();
});
}

profileUI();
render();

function sukunagojo(){
const root=$("#stage");
root.innerHTML='<div class="extra-game sg-game sg-expanded" style="width:min(960px,100%);margin:auto"><div class="sg-top"><div><small>CURSED CLASH · BEST OF THREE</small><b id="sgScore">0 — 0</b></div><div><small>YOUR FIGHTER</small><b id="sgFighter">GOJO</b></div><div><small>ROUND</small><b id="sgRound">1 / 3</b></div></div><div class="sg-picks" id="sgPicks"><button class="extra-action" data-mode="cpu">MODE: VS CPU</button><button class="extra-action" data-fighter="gojo">GOJO · LIMITLESS</button><button class="extra-action" data-fighter="sukuna">SUKUNA · KING OF CURSES</button><button class="extra-action" data-fighter="megumi">MEGUMI · TEN SHADOWS</button><button class="extra-action" data-fighter="hakari">KINJI HAKARI · GAMBLER</button></div><div class="sg-picks" id="sgP2Picks" style="display:none"><b style="color:#fff">PLAYER 2 FIGHTER:</b><button class="extra-action" data-p2="gojo">GOJO</button><button class="extra-action" data-p2="sukuna">SUKUNA</button><button class="extra-action" data-p2="megumi">MEGUMI</button><button class="extra-action" data-p2="hakari">HAKARI</button></div><canvas id="sgCanvas" width="900" height="510"></canvas><div class="sg-bars"><div><span>YOU</span><i><b id="sgHealth"></b></i><small id="sgEnergy">CURSED ENERGY 0%</small></div><div><span>CPU · <b id="sgEnemyName">SUKUNA</b></span><i><b id="sgEnemyHealth"></b></i><small id="sgEnemyEnergy">CURSED ENERGY 0%</small></div></div><div class="sg-status" id="sgStatus">Choose your sorcerer.</div><div class="sg-techs" id="sgTechs"><button data-tech="0"><small>1 · MOVE</small><b id="sgTech0">REVERSAL RED</b><em>20 ENERGY</em></button><button data-tech="1"><small>2 · MOVE</small><b id="sgTech1">LAPSE BLUE</b><em>25 ENERGY</em></button><button data-tech="2"><small>3 · MOVE</small><b id="sgTech2">HOLLOW PURPLE</b><em>65 ENERGY</em></button><button data-tech="3" class="sg-ultimate"><small>4 · ULTIMATE</small><b id="sgTech3">INFINITE VOID</b><em>100 ENERGY</em></button></div><div class="sg-controls"><button data-move="left">◀ LEFT</button><button data-move="right">RIGHT ▶</button><button data-move="jump">JUMP</button><button data-move="attack">J · STRIKE</button><button data-move="dash">SPACE · DASH</button><button data-move="rematch">REMATCH</button></div><div class="sg-status" id="sgP2Help" style="display:none">PLAYER 1: A / D move · W jump · F strike · G dash · 1–4 abilities<br>PLAYER 2: Arrow keys move · ↑ jump · Enter strike · Right Shift dash · 7 / 8 / 9 / 0 abilities</div><p class="sg-help" id="sgHelp">Move A / D or ← / → · Jump W / ↑ · Strike J · Dash Space · Techniques 1–4.</p></div>';
const c=$("#sgCanvas"),g=c.getContext("2d"),status=$("#sgStatus"),fighter=$("#sgFighter"),score=$("#sgScore"),roundEl=$("#sgRound"),enemyName=$("#sgEnemyName"),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const labels={gojo:"GOJO",sukuna:"SUKUNA",megumi:"MEGUMI",hakari:"KINJI HAKARI"};
const kits={
gojo:[["REVERSAL RED",20,"red"],["LAPSE BLUE",25,"blue"],["HOLLOW PURPLE",65,"purple"],["INFINITE VOID",100,"void"]],
sukuna:[["CLEAVE",20,"cleave"],["DISMANTLE",25,"dismantle"],["FUGA · DIVINE FLAME",65,"fuga"],["MALEVOLENT SHRINE",100,"shrine"]],
megumi:[["RABBIT RUSH",18,"rabbits"],["DIVINE DOG",25,"dog"],["NUE",55,"nue"],["SUMMON MAHORAGA",100,"mahoraga"]],
hakari:[["LUCKY PINBALL",20,"pinball"],["GAMBLER'S BARRAGE",30,"barrage"],["IDLE DEATH GAMBLE",65,"jackpot"],["JACKPOT STATE",100,"state"]]};
let choice="gojo",p2Choice="sukuna",mode="cpu",player,enemy,keys={},raf,last=0,alive=true,started=true,over=false,round=1,pWins=0,eWins=0,shake=0,particles=[],shots=[],zones=[],roundTimer=null,enemyCD=.3,sceneTime=0;
function make(x,kind){return{x,y:374,vx:0,vy:0,hp:100,energy:0,kind,face:kind==="gojo"?1:-1,attack:0,stun:0,dash:0,cd:[0,0,0,0],jackpot:0,jackpotReady:false}}
function hud(){if(!player||!enemy)return;$("#sgHealth").style.width=player.hp+"%";$("#sgEnemyHealth").style.width=enemy.hp+"%";$("#sgEnergy").textContent="P1 ENERGY "+Math.floor(player.energy)+"%"+(player.jackpot>0?" · JACKPOT "+Math.ceil(player.jackpot)+"s":"");$("#sgEnemyEnergy").textContent=(mode==="cpu"?"CPU":"P2")+" ENERGY "+Math.floor(enemy.energy)+"%"+(enemy.jackpot>0?" · JACKPOT":"");$("#sgP2Picks").style.display=mode==="local"?"flex":"none";$("#sgP2Help").style.display=mode==="local"?"block":"none";$("#sgHelp").style.display=mode==="local"?"none":"block";$("#sgTechs").querySelectorAll("[data-tech]").forEach(b=>{let i=+b.dataset.tech,k=kits[player.kind][i],locked=player.kind==="hakari"&&i===3&&!player.jackpotReady;b.disabled=!started||player.energy<k[1]||player.cd[i]>0||locked;b.querySelector("b").textContent=k[0];b.querySelector("em").textContent=locked?"UNLOCK WITH JACKPOT":player.cd[i]>0?player.cd[i].toFixed(1)+"s":k[1]+" ENERGY"});$("#sgPicks").querySelectorAll("[data-fighter]").forEach(b=>b.style.outline=b.dataset.fighter===choice?"2px solid #78eaff":"")}
function burst(x,y,color,n=15){for(let i=0;i<n;i++){let a=Math.random()*6.28,v=50+Math.random()*240;particles.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:.5,max:.5,color,r:2+Math.random()*4})}}
function hit(t,n,src,knock=0){if(t.hp<=0)return;t.hp=Math.max(0,t.hp-n);t.stun=Math.max(t.stun,.16);t.vx+=knock;src.energy=clamp(src.energy+11,0,100);burst(t.x,t.y-90,t.kind==="megumi"?"#a68cff":"#ff5279",18);shake=7}
function shot(who,kind,damage,color,speed,r=18){shots.push({x:who.x+who.face*42,y:who.y-100,vx:who.face*speed,owner:who,kind,damage,color,r,life:1.6,hit:false});burst(who.x+who.face*35,who.y-100,color,8)}
function moveAttack(who,target){if(who.attack>0||who.stun>0)return;who.attack=.3;who.face=who.x<target.x?1:-1;if(Math.abs(who.x-target.x)<120)hit(target,8,who,who.face*180)}
function use(who,target,i){
const k=kits[who.kind][i];if(!started||over||who.cd[i]>0||who.stun>0)return;
const boosted=who.kind==="hakari"&&who.jackpot>0;if(who.kind==="hakari"&&i===3&&!who.jackpotReady){if(who===player)status.textContent="Win the jackpot with your domain first!";return}
if(who.energy<k[1]){if(who===player)status.textContent="Need "+k[1]+" cursed energy.";return}
who.energy-=k[1];who.cd[i]=[2.2,3.2,7.5,16][i];who.attack=.45;let d=Math.abs(who.x-target.x),f=who.x<target.x?1:-1,boost=n=>boosted&&i<2?Math.round(n*1.65):n;
switch(k[2]){
case"red":if(d<290)hit(target,20,who,f*600);else shot(who,"red",20,"#ff315d",590,28);zones.push({x:who.x+f*80,y:who.y-100,r:70,life:.6,max:.6,kind:"red"});status.textContent="REVERSAL RED · EXPLOSIVE REPULSION!";break;
case"blue":if(d<390){target.vx-=f*470;hit(target,13,who,-f*130)}zones.push({x:who.x+f*180,y:who.y-95,r:140,life:1.4,max:1.4,kind:"blue"});status.textContent="LAPSE BLUE · ATTRACTION!";break;
case"purple":shot(who,"purple",42,"#bd8bff",710,38);status.textContent="HOLLOW PURPLE · IMAGINARY MASS!";break;
case"void":zones.push({x:450,y:255,r:470,life:3,max:3,kind:"void",owner:who});target.stun=1.8;hit(target,23,who);status.textContent="DOMAIN EXPANSION: INFINITE VOID!";break;
case"cleave":if(d<230)hit(target,27,who,f*390);else shot(who,"cleave",19,"#ff5370",560);status.textContent="CLEAVE · ADAPTIVE CUT!";break;
case"dismantle":for(let n=0;n<6;n++)setTimeout(()=>{if(alive&&active==="sukunagojo")shot(who,"dismantle",8,"#ff7890",690,8)},n*75);status.textContent="DISMANTLE · RAPID SLASH BARRAGE!";break;
case"fuga":shot(who,"fuga",48,"#ff7a25",430,34);status.textContent="FUGA: OPEN · DIVINE FLAME!";break;
case"shrine":zones.push({x:450,y:300,r:360,life:3.5,max:3.5,kind:"shrine",owner:who});burst(target.x,target.y-90,"#ff274e",50);status.textContent="DOMAIN EXPANSION: MALEVOLENT SHRINE!";break;
case"rabbits":for(let n=0;n<9;n++)shots.push({x:who.x+f*30,y:who.y-30-n*3,vx:f*(430+Math.random()*180),owner:who,kind:"rabbit",damage:3,color:"#f3f0e8",r:13,life:1,hit:false});if(d<250)hit(target,boost(13),who,f*240);status.textContent="RABBIT RUSH · A SWARM OF DIVINE RABBITS!";break;
case"dog":hit(target,boost(26),who,f*420);zones.push({x:target.x,y:target.y-90,r:65,life:.5,max:.5,kind:"dog"});status.textContent="DIVINE DOG · TOTALITY!";break;
case"nue":shot(who,"nue",32,"#b28aff",390,45);zones.push({x:target.x,y:target.y-100,r:100,life:.8,max:.8,kind:"lightning"});status.textContent="NUE · LIGHTNING STRIKE!";break;
case"mahoraga":zones.push({x:target.x,y:target.y-110,r:120,life:1.2,max:1.2,kind:"mahoraga"});hit(target,48,who,f*500);burst(target.x,target.y-100,"#e4e6ed",55);status.textContent="WITH THIS TREASURE, I SUMMON... MAHORAGA!";break;
case"pinball":for(let n=0;n<4;n++)shots.push({x:who.x+f*30,y:who.y-90,vx:f*(420+n*80),owner:who,kind:"pinball",damage:boost(8),color:"#ff8ed2",r:17,life:1.3,hit:false});status.textContent=boosted?"JACKPOT LUCKY PINBALL · BOOSTED!":"LUCKY PINBALL!";break;
case"barrage":for(let n=0;n<7;n++)setTimeout(()=>{if(alive&&active==="sukunagojo"&&started&&Math.abs(who.x-target.x)<220){hit(target,boost(4),who,f*75);burst(who.x+f*65,target.y-90,boosted?"#55ff9a":"#ffb0d6",7)}},n*65);status.textContent=boosted?"JACKPOT GAMBLER'S BARRAGE · BOOSTED!":"GAMBLER'S BARRAGE!";break;
case"jackpot":zones.push({x:450,y:255,r:470,life:2.2,max:2.2,kind:"domain",owner:who});burst(450,245,"#ff72c8",55);if(Math.random()<.58){who.jackpotReady=true;who.cd[3]=0;status.textContent="JACKPOT!!! THE FEVER BONUS IS READY · USE MOVE 4!"}else status.textContent="IDLE DEATH GAMBLE · NO JACKPOT THIS TIME!";break;
case"state":who.jackpotReady=false;who.jackpot=12;who.hp=100;who.energy=100;who.cd[3]=16;status.textContent="JACKPOT STATE · FULL RESTORATION · GREEN AURA · BOOSTED MOVES!";break;
}hud()}
function reset(){let others=Object.keys(kits).filter(k=>k!==choice),cpu=mode==="local"?p2Choice:others[Math.floor(Math.random()*others.length)];if(mode==="cpu"&&cpu===choice)cpu=others.find(k=>k!==choice)||"sukuna";player=make(230,choice);enemy=make(670,cpu);player.face=1;enemy.face=-1;shots=[];zones=[];particles=[];over=false;started=true;enemyCD=.25;status.textContent=mode==="local"?"LOCAL VERSUS! Player 1 vs Player 2.":"FIGHT! CPU abilities are enabled. Stay sharp.";fighter.textContent=labels[choice];enemyName.textContent=mode==="cpu"?labels[cpu]:"P2 · "+labels[cpu];hud()}
function dash(who=player){if(!who||who.dash>0)return;who.dash=.24;who.vx=who.face*670;burst(who.x,who.y-40,who===player?"#75eaff":"#ff8bcb",12)}
function jump(who=player){if(who.y>=373)who.vy=-590}
function control(m){if(m==="left")player.vx=-260;if(m==="right")player.vx=260;if(m==="jump")jump();if(m==="attack")moveAttack(player,enemy);if(m==="dash")dash();if(m==="rematch"){round=1;pWins=eWins=0;score.textContent="0 — 0";roundEl.textContent="1 / 3";reset()}}
function down(e){let k=e.key.toLowerCase();keys[k]=true;if(["arrowleft","arrowright","arrowup"," "].includes(k))e.preventDefault();if(k==="f"||k==="j")moveAttack(player,enemy);if(k==="g"||k===" ")dash(player);if(k==="w"||k==="arrowup"&&mode==="cpu")jump(player);if("1234".includes(k))use(player,enemy,+k-1);if(mode==="local"){if(k==="enter")moveAttack(enemy,player);if(k==="shift")dash(enemy);if(k==="arrowup")jump(enemy);if("7890".includes(k))use(enemy,player, k==="0"?3:+k-7)}}
function up(e){keys[e.key.toLowerCase()]=false}
function click(e){let b=e.target.closest("[data-fighter],[data-p2],[data-mode],[data-move],[data-tech]");if(!b)return;if(b.dataset.mode){mode=mode==="cpu"?"local":"cpu";b.textContent=mode==="cpu"?"MODE: VS CPU":"MODE: 2 PLAYERS";round=1;pWins=eWins=0;score.textContent="0 — 0";reset();return}if(b.dataset.p2){p2Choice=b.dataset.p2;$("#sgP2Picks").querySelectorAll("[data-p2]").forEach(x=>x.style.outline=x.dataset.p2===p2Choice?"2px solid #ff8bcb":"");reset();return}if(b.dataset.fighter){choice=b.dataset.fighter;round=1;pWins=eWins=0;score.textContent="0 — 0";roundEl.textContent="1 / 3";reset();return}if(b.dataset.tech!==undefined)use(player,enemy,+b.dataset.tech);if(b.dataset.move)control(b.dataset.move)}
root.addEventListener("click",click);window.addEventListener("keydown",down);window.addEventListener("keyup",up);
function finish(){if(over)return;over=true, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();if(enemy.hp<=0)pWins++;else eWins++;score.textContent=pWins+" — "+eWins;if(pWins>=2||eWins>=2){started=false;status.textContent=pWins>=2?(mode==="local"?"PLAYER 1 WINS!":"VICTORY!")+" Press REMATCH.":(mode==="local"?"PLAYER 2 WINS!":"DEFEAT!")+" Press REMATCH.";return}round++;roundEl.textContent=round+" / 3";status.textContent=enemy.hp<=0?"ROUND WON!":"ROUND LOST!";roundTimer=setTimeout(()=>{if(alive&&active==="sukunagojo"&&pWins<2&&eWins<2)reset()},1300)}
function background(t){let sky=g.createLinearGradient(0,0,0,510);sky.addColorStop(0,"#101a3c");sky.addColorStop(.55,"#45304e");sky.addColorStop(1,"#171a29");g.fillStyle=sky;g.fillRect(0,0,900,510);g.fillStyle="#282035";g.beginPath();g.moveTo(0,310);g.lineTo(130,245);g.lineTo(235,302);g.lineTo(360,226);g.lineTo(470,302);g.lineTo(610,245);g.lineTo(760,305);g.lineTo(900,245);g.lineTo(900,510);g.lineTo(0,510);g.fill();g.fillStyle="#25202d";g.fillRect(0,382,900,128);for(let i=0;i<35;i++){let x=(i*137+t*(i%2?7:-5)+9000)%900,y=35+i*59%310;g.fillStyle="#ffdca866";g.fillRect(x,y,2,2)}}
function drawFighter(o,t){
const k=o.kind,colors={gojo:["#17283e","#75eaff"],sukuna:["#8e203e","#ff3c63"],megumi:["#171d32","#a58cff"],hakari:["#d6c6b7",o.jackpot>0?"#35ff91":"#f2d69b"]},[coat,glow]=colors[k];
const moving=Math.abs(o.vx)>35,step=moving?Math.sin(t*15)*10:Math.sin(t*3)*2,attack=o.attack>0;
g.save();g.translate(o.x,o.y);g.scale(o.face,1);
if(o.dash>0){g.globalAlpha=.35;for(let n=1;n<=3;n++){g.fillStyle=glow;g.beginPath();g.ellipse(-n*22,-85,25,48,0,0,6.28);g.fill()}g.globalAlpha=1}
if(o.jackpot>0){g.shadowColor="#36ff8c";g.shadowBlur=34;g.strokeStyle="#4dffa0";g.lineWidth=4;for(let n=0;n<4;n++){g.beginPath();g.ellipse(0,-88,42+n*15,65+n*8,t*2+n,0,6.28);g.stroke()}}else{g.shadowColor=glow;g.shadowBlur=19;g.strokeStyle=glow+"88";g.lineWidth=3;g.beginPath();g.ellipse(0,-83,37,62,0,0,6.28);g.stroke()}
g.shadowBlur=0;g.lineCap="round";g.strokeStyle="#111522";g.lineWidth=13;g.beginPath();g.moveTo(-10,-42);g.lineTo(-14+step,-13);g.lineTo(-18+step,-5);g.moveTo(10,-42);g.lineTo(15-step,-13);g.lineTo(19-step,-5);g.stroke();
g.strokeStyle="#dce8f4";g.lineWidth=5;g.beginPath();g.moveTo(-18+step,-5);g.lineTo(-7+step,-5);g.moveTo(19-step,-5);g.lineTo(29-step,-5);g.stroke();
g.fillStyle=coat;g.beginPath();g.moveTo(-21,-119);g.quadraticCurveTo(0,-130,21,-119);g.lineTo(27,-45);g.quadraticCurveTo(0,-32,-27,-45);g.closePath();g.fill();
g.fillStyle=k==="gojo"?"#dce9f3":k==="sukuna"?"#301426":k==="megumi"?"#080f20":"#eee2d5";g.beginPath();g.moveTo(-8,-119);g.lineTo(0,-101);g.lineTo(8,-119);g.lineTo(4,-55);g.lineTo(-4,-55);g.closePath();g.fill();
g.strokeStyle=glow;g.lineWidth=2;g.beginPath();g.moveTo(-22,-111);g.lineTo(-15,-75);g.moveTo(22,-111);g.lineTo(15,-75);g.stroke();
g.strokeStyle="#edc3b0";g.lineWidth=10;g.beginPath();g.moveTo(-19,-108);g.lineTo(-31,-83);g.lineTo(-25,-65);g.moveTo(19,-108);g.lineTo(attack?72:31,attack?-91:-82);g.lineTo(attack?82:24,attack?-91:-62);g.stroke();
g.fillStyle="#f0c8b6";g.beginPath();g.arc(attack?82:24,attack?-91:-62,7,0,6.28);g.fill();
g.fillStyle="#e9bda9";g.fillRect(-6,-133,12,16);g.fillStyle="#edc7b5";g.beginPath();g.ellipse(0,-151,18,23,0,0,6.28);g.fill();
g.fillStyle=k==="gojo"?"#edf5ff":k==="sukuna"?"#e9b5b2":k==="megumi"?"#101728":"#ded2c8";g.beginPath();if(k==="megumi"){g.moveTo(-18,-158);g.lineTo(-27,-192);g.lineTo(-8,-174);g.lineTo(1,-199);g.lineTo(8,-174);g.lineTo(25,-190);g.lineTo(17,-153)}else{g.moveTo(-18,-158);g.lineTo(-21,-182);g.lineTo(-8,-172);g.lineTo(-2,-190);g.lineTo(7,-172);g.lineTo(19,-184);g.lineTo(17,-156)}g.closePath();g.fill();
g.fillStyle="#171522";g.fillRect(-12,-153,7,3);g.fillRect(5,-153,7,3);
if(k==="gojo"){g.fillStyle="#172b47";g.fillRect(-19,-160,38,8);g.strokeStyle="#8ff1ff";g.lineWidth=2;g.strokeRect(-15,-159,30,6)}
if(k==="sukuna"){g.strokeStyle="#7d142e";g.lineWidth=2.5;g.beginPath();g.moveTo(-15,-143);g.lineTo(-5,-139);g.moveTo(7,-139);g.lineTo(16,-143);g.moveTo(-17,-151);g.lineTo(-8,-148);g.stroke();g.fillStyle="#7e1d36";g.fillRect(-4,-136,8,2)}
if(k==="megumi"){g.fillStyle="#090d19";g.fillRect(-20,-169,40,9);g.fillStyle="#080d1a";g.beginPath();g.moveTo(-25,-112);g.lineTo(-39,-69);g.lineTo(-22,-80);g.lineTo(-18,-45);g.lineTo(0,-57);g.lineTo(18,-45);g.lineTo(24,-83);g.lineTo(38,-69);g.lineTo(24,-112);g.fill()}
if(k==="hakari"){g.fillStyle="#30272a";g.beginPath();g.moveTo(-18,-166);g.lineTo(-11,-177);g.lineTo(0,-169);g.lineTo(12,-179);g.lineTo(19,-164);g.closePath();g.fill();g.fillStyle="#fff";g.fillRect(-17,-159,34,4)}
if(k==="sukuna"){g.strokeStyle="#7d142e";g.lineWidth=2;g.beginPath();g.moveTo(-15,-149);g.lineTo(-8,-145);g.lineTo(-13,-139);g.moveTo(14,-149);g.lineTo(8,-145);g.lineTo(13,-139);g.stroke()}
if(attack){g.strokeStyle=glow;g.lineWidth=5;g.shadowColor=glow;g.shadowBlur=18;g.beginPath();g.arc(48,-94,32,-.9,.9);g.stroke()}g.restore();
}
function drawProjectile(s,t){
g.save();g.translate(s.x,s.y);g.shadowColor=s.color;g.shadowBlur=24;
if(["red","fuga","purple"].includes(s.kind)){let r=s.kind==="purple"?s.r:s.kind==="fuga"?s.r:s.r*.8;let grad=g.createRadialGradient(-r*.35,-r*.35,2,0,0,r*1.3);grad.addColorStop(0,"#fff");grad.addColorStop(.25,s.color);grad.addColorStop(1,"#240d32");g.fillStyle=grad;g.beginPath();g.arc(0,0,r,0,6.28);g.fill();g.strokeStyle=s.color;g.lineWidth=4;for(let n=0;n<3;n++){g.beginPath();g.ellipse(0,0,r+8+n*7,r*.45+4,n*.8,0,6.28);g.stroke()}if(s.kind==="purple"){g.strokeStyle="#f2d9ff";g.lineWidth=3;g.beginPath();g.arc(0,0,r+15,0,6.28);g.stroke()}if(s.kind==="fuga"){g.fillStyle="#ffb02e";for(let n=0;n<5;n++){g.beginPath();g.moveTo(-12+n*6,10);g.quadraticCurveTo(-25+n*8,-24,-12+n*7,-42);g.quadraticCurveTo(4+n*5,-17,-12+n*6,10);g.fill()}}}
else if(s.kind==="cleave"||s.kind==="dismantle"){g.strokeStyle=s.kind==="cleave"?"#ffced8":"#ff718d";g.lineWidth=s.kind==="cleave"?7:4;g.beginPath();g.moveTo(-26,-22);g.quadraticCurveTo(0,0,34,18);g.stroke();g.strokeStyle="#fff";g.lineWidth=1.5;g.beginPath();g.moveTo(-20,-18);g.lineTo(27,14);g.stroke()}
else if(s.kind==="rabbit"){g.fillStyle="#f6f1e8";g.beginPath();g.ellipse(0,3,13,9,0,0,6.28);g.ellipse(3,-7,8,8,0,0,6.28);g.ellipse(-3,-18,4,11,-.2,0,6.28);g.ellipse(6,-18,4,11,.2,0,6.28);g.fill();g.fillStyle="#171522";g.fillRect(5,-9,2,2)}
else if(s.kind==="nue"){g.fillStyle="#251d42";g.beginPath();g.moveTo(-28,0);g.lineTo(-8,-15);g.lineTo(0,-5);g.lineTo(10,-20);g.lineTo(29,0);g.lineTo(9,8);g.lineTo(0,20);g.lineTo(-10,8);g.closePath();g.fill();g.strokeStyle="#d8c6ff";g.lineWidth=4;for(let n=0;n<3;n++){g.beginPath();g.moveTo(-12+n*12,-20);g.lineTo(-18+n*12,18);g.stroke()}}
else if(s.kind==="pinball"){g.fillStyle="#ff9ed7";g.beginPath();g.arc(0,0,s.r,0,6.28);g.fill();g.strokeStyle="#fff";g.lineWidth=3;g.beginPath();g.arc(0,0,s.r*.65,(s.age||0)*5,(s.age||0)*5+4.5);g.stroke();g.fillStyle="#fff";g.beginPath();g.arc(0,0,4,0,6.28);g.fill()}
else{g.fillStyle=s.color;g.beginPath();g.arc(0,0,s.r,0,6.28);g.fill()}g.restore();
}
function frame(t){if(!alive)return;let dt=Math.min(.032,(t-last)/1000||0);last=t;sceneTime=t/1000;if(started&&!over){for(let o of [player,enemy]){o.energy=clamp(o.energy+dt*2.7,0,100);o.cd=o.cd.map(v=>Math.max(0,v-dt));if(o.jackpot>0){o.jackpot=Math.max(0,o.jackpot-dt);o.hp=clamp(o.hp+dt*15,0,100)}}if(keys.a){player.vx=-290;player.face=-1}else if(keys.d){player.vx=290;player.face=1}else if(player.dash<=0)player.vx*=Math.pow(.001,dt);if(player.dash>0)player.dash-=dt;player.x=clamp(player.x+player.vx*dt,55,845);player.y+=player.vy*dt;player.vy+=1550*dt;if(player.y>374){player.y=374;player.vy=0}
if(mode==="local"){if(keys.arrowleft){enemy.vx=-290;enemy.face=-1}else if(keys.arrowright){enemy.vx=290;enemy.face=1}else if(enemy.dash<=0)enemy.vx*=Math.pow(.001,dt);if(enemy.dash>0)enemy.dash-=dt;enemy.x=clamp(enemy.x+enemy.vx*dt,55,845);enemy.y+=enemy.vy*dt;enemy.vy+=1550*dt;if(enemy.y>374){enemy.y=374;enemy.vy=0}}else{enemy.face=enemy.x>player.x?-1:1;let d=Math.abs(enemy.x-player.x);if(enemy.stun>0)enemy.stun-=dt;else if(d>112){enemy.vx=enemy.face*185;enemy.x+=enemy.vx*dt}else{enemyCD-=dt;if(enemyCD<=0){enemyCD=.32+Math.random()*.38;let ready=enemy.cd.map((v,i)=>({v,i})).filter(q=>q.v<=0&&enemy.energy>=kits[enemy.kind][q.i][1]&&(q.i!==3||enemy.kind!=="hakari"||enemy.jackpotReady));if(ready.length&&Math.random()<.82){let pick=ready[Math.floor(Math.random()*ready.length)];if(enemy.kind==="hakari"&&enemy.jackpot<=0)pick=ready.find(q=>q.i===2)||pick;use(enemy,player,pick.i)}else moveAttack(enemy,player)}}enemy.x=clamp(enemy.x,55,845)}player.stun=Math.max(0,player.stun-dt);enemy.stun=Math.max(0,enemy.stun-dt);player.attack=Math.max(0,player.attack-dt);enemy.attack=Math.max(0,enemy.attack-dt);
shots.forEach(s=>{s.x+=s.vx*dt;s.age=(s.age||0)+dt;s.life-=dt;let target=s.owner===player?enemy:player;if(!s.hit&&Math.abs(s.x-target.x)<s.r+24&&Math.abs(s.y-(target.y-100))<105){hit(target,s.damage,s.owner,Math.sign(s.vx)*-155);s.hit=true;burst(s.x,s.y,s.color,12)}});shots=shots.filter(s=>s.life>0&&!s.hit);zones.forEach(z=>{z.life-=dt;if(["shrine","void","domain"].includes(z.kind)){let target=z.owner===player?enemy:player;if(Math.abs(target.x-z.x)<z.r&&Math.random()<dt*2.5)hit(target,z.kind==="shrine"?5:3,z.owner)}});zones=zones.filter(z=>z.life>0);if(enemy.hp<=0||player.hp<=0)finish()}
particles.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=100*dt;p.life-=dt});particles=particles.filter(p=>p.life>0);g.save();if(shake>0){g.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);shake=Math.max(0,shake-dt*28)}background(sceneTime);zones.forEach(z=>{g.save();g.globalAlpha=Math.max(0,z.life/z.max);if(z.kind==="void"||z.kind==="domain"){g.fillStyle=z.kind==="domain"?"#45102f":"#120b38";g.globalAlpha*=.62;g.fillRect(0,0,900,510);g.globalAlpha=Math.max(0,z.life/z.max);g.strokeStyle=z.kind==="domain"?"#ff91d2":"#b7a0ff";g.lineWidth=2;for(let n=0;n<12;n++){g.beginPath();g.arc(450,255,30+n*34+Math.sin(sceneTime*3+n)*8,0,6.28);g.stroke()}for(let n=0;n<18;n++){g.save();g.translate(450,255);g.rotate(n*6.28/18+sceneTime*.35);g.strokeStyle=z.kind==="domain"?"#ff8bcb":"#a8caff";g.beginPath();g.moveTo(0,-80);g.lineTo(0,-225);g.stroke();g.restore()}g.fillStyle="#fff";g.font="bold 20px sans-serif";g.textAlign="center";g.fillText(z.kind==="domain"?"IDLE DEATH GAMBLE":"INFINITE VOID",450,90);g.textAlign="left"}else if(z.kind==="mahoraga"){g.fillStyle="#b8becb";g.shadowColor="#fff";g.shadowBlur=28;g.beginPath();g.ellipse(z.x,z.y-30,43,78,0,0,6.28);g.fill();g.fillStyle="#252a3b";g.fillRect(z.x-36,z.y-85,72,48);g.strokeStyle="#e6e9f4";g.lineWidth=9;g.beginPath();g.moveTo(z.x-25,z.y-100);g.lineTo(z.x-57,z.y-160);g.moveTo(z.x+25,z.y-100);g.lineTo(z.x+57,z.y-160);g.moveTo(z.x-20,z.y+25);g.lineTo(z.x-40,z.y+75);g.moveTo(z.x+20,z.y+25);g.lineTo(z.x+40,z.y+75);g.stroke();g.strokeStyle="#e8e8f4";g.lineWidth=6;g.beginPath();g.arc(z.x,z.y-155,35,0,6.28);g.stroke();g.fillStyle="#fff";g.font="bold 20px sans-serif";g.textAlign="center";g.fillText("MAHORAGA",z.x,z.y-210);g.textAlign="left"}else if(z.kind==="dog"){g.fillStyle="#11131e";g.shadowColor="#aeb9d6";g.shadowBlur=24;g.beginPath();g.ellipse(z.x,z.y,54,24,-.1,0,6.28);g.ellipse(z.x+34,z.y-25,24,20,-.3,0,6.28);g.moveTo(z.x+47,z.y-35);g.lineTo(z.x+65,z.y-57);g.lineTo(z.x+58,z.y-26);g.fill();g.strokeStyle="#d9e3ff";g.lineWidth=4;g.beginPath();g.moveTo(z.x-30,z.y+12);g.lineTo(z.x-45,z.y+39);g.moveTo(z.x+18,z.y+12);g.lineTo(z.x+30,z.y+39);g.stroke()}else if(z.kind==="lightning"){g.strokeStyle="#d9c7ff";g.shadowColor="#b28aff";g.shadowBlur=30;g.lineWidth=7;for(let n=0;n<5;n++){g.beginPath();let x=z.x-50+n*25;g.moveTo(x,z.y-85);g.lineTo(x-15,z.y-35);g.lineTo(x+12,z.y-12);g.lineTo(x-8,z.y+38);g.stroke()}}else{g.strokeStyle=z.kind==="blue"?"#62caff":z.kind==="mahoraga"?"#e8e8f4":"#ff6688";g.shadowColor=g.strokeStyle;g.shadowBlur=25;g.lineWidth=z.kind==="mahoraga"?13:7;g.beginPath();g.arc(z.x,z.y,z.r,0,6.28);g.stroke();if(z.kind==="mahoraga"){g.fillStyle="#fff";g.font="bold 20px sans-serif";g.textAlign="center";g.fillText("MAHORAGA",z.x,z.y-95);g.textAlign="left"}}g.restore()});shots.forEach(s=>drawProjectile(s,sceneTime));drawFighter(player,sceneTime);drawFighter(enemy,sceneTime);particles.forEach(p=>{g.globalAlpha=Math.max(0,p.life/p.max);g.fillStyle=p.color;g.beginPath();g.arc(p.x,p.y,p.r,0,6.28);g.fill()});g.restore();g.fillStyle="#121426";g.fillRect(22,18,340,19);g.fillRect(538,18,340,19);g.fillStyle="#62ddff";g.fillRect(22,18,340*player.hp/100,19);g.fillStyle="#ff456c";g.fillRect(538,18,340*enemy.hp/100,19);g.fillStyle="#fff";g.font="bold 13px sans-serif";g.fillText(labels[player.kind]+" · YOU",24,55);g.textAlign="right";g.fillText(labels[enemy.kind]+" · CPU",876,55);g.textAlign="left";g.fillStyle="#20253c";g.fillRect(22,65,210,8);g.fillRect(668,65,210,8);g.fillStyle="#a5eaff";g.fillRect(22,65,210*player.energy/100,8);g.fillStyle="#ff9bb0";g.fillRect(668,65,210*enemy.energy/100,8);hud();raf=requestAnimationFrame(frame)}
reset();raf=requestAnimationFrame(frame);
clean=()=>{alive=false, (()=>{try{if(typeof score==="number"&&Number.isFinite(score)&&window.sigeonRecordScore)window.sigeonRecordScore(active,Math.max(0,Math.floor(score)))}catch(_scoreError){}})();cancelAnimationFrame(raf);clearTimeout(roundTimer);window.removeEventListener("keydown",down);window.removeEventListener("keyup",up);root.removeEventListener("click",click);keys={}};
}

function verity(){
const root=$("#stage"),key="sigeon-verity-save-v1";
const forms=["VERITY EGG","BABY VERITY","SUNNY VERITY","BOUNCY VERITY","SPEED VERITY","WARRIOR VERITY","NINJA VERITY","FLAME VERITY","STORM VERITY","SHADOW VERITY","CRYSTAL VERITY","GOLDEN VERITY","GALAXY VERITY","VOID VERITY","ROYAL VERITY","ULTIMATE VERITY"];
let data={power:0,evolution:0,wins:0,stage:1,auto:0,rebirths:0,enemyHp:35};
try{data={...data,...JSON.parse(localStorage.getItem(key)||"{}")}}catch(e){}
const multiplier=()=>1+data.rebirths*.5,form=()=>Math.min(15,Math.floor(data.evolution/25)),enemyMax=()=>Math.round(35*Math.pow(1.34,data.stage-1)*(data.stage%5===0?2.3:1));
if(!data.enemyHp||data.enemyHp<=0)data.enemyHp=enemyMax();
root.innerHTML='<div class="extra-game verity-game" style="width:min(820px,100%);margin:auto;color:#fff"><div class="verity-wrap v2"><div class="v2-heading"><div><small>THE VERITY CHRONICLES</small><h2>RAISE YOUR VERITY</h2><p>Train it. Evolve it. Take over all four worlds.</p></div><div class="v2-rank" id="vRank">FORM 01</div></div><div class="verity-stats"><div class="verity-stat">POWER<b id="vPower">0</b></div><div class="verity-stat">EVOLUTION<b id="vEvo">0</b></div><div class="verity-stat">WINS<b id="vWins">0</b></div><div class="verity-stat">STAGE<b id="vStage">1 / 40</b></div></div><div class="v2-world" id="vWorld">SUNLIT FIELD</div><div class="v2-showcase"><canvas id="vCanvas" width="760" height="360" aria-label="Animated yellow Verity evolution creature"></canvas><div class="v2-creature-label"><b id="vForm">VERITY EGG</b><span id="vNext">25 evolution points to next form</span></div><div class="v2-progress"><i id="vFormBar"></i></div><button class="verity-train" id="vOrb">✦ TRAIN VERITY · +1 POWER</button></div><div class="v2-grid"><section class="verity-panel"><h3>⚔️ WORLD BATTLE</h3><div class="v2-enemy"><b id="vEnemyName">FIELD TRAINING DUMMY</b><span id="vEnemyHp">35 / 35 HP</span></div><div class="verity-bar"><i id="vEnemyBar"></i></div><p id="vEnemyText">Defeat enemies to unlock the next stage. A boss appears every five stages.</p><button data-action="fight">⚡ ATTACK ENEMY</button></section><section class="verity-panel"><h3>✧ EVOLUTION LAB</h3><p id="vUpgradeText">Hire trainers to create power automatically. Rebirths give permanent multipliers.</p><button data-action="trainer">BUY TRAINER · 50 POWER</button><button data-action="boost">EVOLUTION BOOST · 125 POWER</button><button data-action="rebirth">REBIRTH · STAGE 20</button></section></div><div class="v2-footer"><span>16 unique forms</span><span>4 changing worlds</span><span>40 stages</span><span>AUTO-SAVING</span></div></div></div>';
const $v=id=>root.querySelector("#"+id),canvasEl=$v("vCanvas"),ctx=canvasEl.getContext("2d");
let lastForm=-1,pop=0,flash=0,anim=0,hitFlash=0;
function save(){localStorage.setItem(key,JSON.stringify(data))}
function drawCreature(){
 const f=form(),t=performance.now()/1000,bob=Math.sin(t*3)*5,world=Math.floor((data.stage-1)/10),cx=380,cy=213+bob;
 ctx.clearRect(0,0,760,360);
 const palettes=[["#f8d77b","#365c54","#a7d6a0"],["#ffcf70","#563d68","#d5a4f5"],["#b9a2ff","#182a58","#69d9ff"],["#ffc65c","#401d45","#ff6a62"]];
 const pal=palettes[world],sky=ctx.createLinearGradient(0,0,0,360);sky.addColorStop(0,pal[1]);sky.addColorStop(.65,"#202d3b");sky.addColorStop(1,"#111c2a");ctx.fillStyle=sky;ctx.fillRect(0,0,760,360);
 // World-specific scenery silhouettes
 if(world===0){ctx.fillStyle="#355b4c";for(let i=0;i<9;i++){let x=i*105-25;ctx.beginPath();ctx.arc(x+35,245,65+(i%3)*15,Math.PI,Math.PI*2);ctx.fill()}ctx.fillStyle="#8bbd77";ctx.fillRect(0,292,760,68);for(let i=0;i<16;i++){ctx.strokeStyle="#b7e69a66";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(i*52,330);ctx.lineTo(i*52-8,311);ctx.stroke()}}
 if(world===1){ctx.fillStyle="#252d4a";for(let i=0;i<8;i++){let x=i*115;ctx.fillRect(x,125,70,190);ctx.fillStyle="#e8a9ff55";for(let y=145;y<290;y+=30)ctx.fillRect(x+15,y,8,10);ctx.fillStyle="#252d4a"}ctx.fillStyle="#4a3e61";ctx.fillRect(0,315,760,45)}
 if(world===2){ctx.fillStyle="#171b31";for(let i=0;i<7;i++){ctx.beginPath();ctx.moveTo(i*130,315);ctx.lineTo(i*130+65,90+(i%3)*45);ctx.lineTo(i*130+130,315);ctx.fill()}ctx.strokeStyle="#9b82df66";ctx.lineWidth=3;for(let i=0;i<5;i++){ctx.beginPath();ctx.arc(380,190,75+i*32,0,Math.PI*2);ctx.stroke()}}
 if(world===3){ctx.fillStyle="#2e1837";for(let i=0;i<6;i++){ctx.fillRect(i*145,110+(i%2)*40,95,220);ctx.fillStyle="#ff9a4c55";ctx.fillRect(i*145+20,150,12,90);ctx.fillStyle="#2e1837"}ctx.fillStyle="#5c2b43";ctx.fillRect(0,318,760,42)}
 for(let i=0;i<40;i++){const x=(i*97+t*(i%2?9:-6)+7600)%760,y=20+(i*53%280);ctx.fillStyle=i%4?"#fff0b955":"#ffe27c99";ctx.fillRect(x,y,2+(i%3),2+(i%3))}
 // creature shadow and aura
 ctx.fillStyle="#0006";ctx.beginPath();ctx.ellipse(cx,307,115,19,0,0,Math.PI*2);ctx.fill();
 const glow=f>=12?"#c8a4ff":f>=8?"#ff8b45":"#ffe16a";ctx.save();ctx.globalAlpha=.25+.12*Math.sin(t*4);ctx.fillStyle=glow;ctx.beginPath();ctx.arc(cx,cy,95+f*2,0,Math.PI*2);ctx.fill();ctx.restore();
 // wings/tail/back silhouette changes
 if(f>=4){ctx.strokeStyle=f>=12?"#c7a6ff":"#ffe3a0";ctx.lineWidth=9;ctx.beginPath();ctx.ellipse(cx,cy+5,95+f*2,60,Math.sin(t)*.12,0,Math.PI*2);ctx.stroke()}
 if(f>=7){for(const side of [-1,1]){ctx.fillStyle=f>=12?"#9b80d9":f>=10?"#a5eaff":"#ff9348";ctx.beginPath();ctx.moveTo(cx+side*35,cy-35);ctx.quadraticCurveTo(cx+side*150,cy-150-Math.sin(t*4)*15,cx+side*165,cy-20);ctx.quadraticCurveTo(cx+side*110,cy+12,cx+side*35,cy+8);ctx.fill();ctx.strokeStyle="#fff4d2";ctx.lineWidth=3;ctx.stroke()}}
 if(f>=9){ctx.strokeStyle=f>=12?"#e0c7ff":"#ffda79";ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(cx+45,cy+35);ctx.quadraticCurveTo(cx+125,cy+95,cx+165+Math.sin(t*4)*12,cy+28);ctx.stroke();ctx.fillStyle=glow;ctx.beginPath();ctx.arc(cx+165+Math.sin(t*4)*12,cy+28,12,0,Math.PI*2);ctx.fill()}
 // body silhouette varies from egg to armored star beast
 const rx=[34,48,55,60,58,66,63,70,72,76,80,84,89,91,96,102][f],ry=[43,48,52,49,42,55,58,55,62,58,65,68,72,75,77,82][f];
 const body=ctx.createRadialGradient(cx-27,cy-36,4,cx,cy,rx*1.35);body.addColorStop(0,"#fff9c6");body.addColorStop(.42,pal[0]);body.addColorStop(1,f>=12?"#6f4a9b":"#a65b1c");ctx.fillStyle=body;ctx.shadowColor=glow;ctx.shadowBlur=28;ctx.beginPath();
 if(f===0){ctx.ellipse(cx,cy,rx*.78,ry,0,0,Math.PI*2)}
 else if(f<4){ctx.ellipse(cx,cy,rx,ry,Math.sin(t*2)*.08,0,Math.PI*2)}
 else if(f<8){ctx.moveTo(cx-rx,cy+ry*.55);ctx.quadraticCurveTo(cx-rx*1.2,cy-ry*.7,cx,cy-ry);ctx.quadraticCurveTo(cx+rx*1.2,cy-ry*.7,cx+rx,cy+ry*.55);ctx.quadraticCurveTo(cx,cy+ry*1.15,cx-rx,cy+ry*.55)}
 else if(f<12){ctx.moveTo(cx,cy-ry);for(let i=0;i<12;i++){const a=-Math.PI/2+i*Math.PI/6,r=i%2?rx*.86:rx*1.1;ctx.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*ry)}ctx.closePath()}
 else{ctx.moveTo(cx-rx,cy);for(let i=0;i<8;i++){const a=i*Math.PI/4;ctx.lineTo(cx+Math.cos(a)*rx*(i%2?.82:1.15),cy+Math.sin(a)*ry*(i%2?.82:1.08))}ctx.closePath()}
 ctx.fill();ctx.shadowBlur=0;ctx.strokeStyle="#fff0a7";ctx.lineWidth=4;ctx.stroke();
 // armour plates and chest emblem appear on later forms
 if(f>=5){ctx.fillStyle=f>=12?"#d8c0ff":"#b77c31";for(let side of [-1,1]){ctx.beginPath();ctx.moveTo(cx+side*rx*.55,cy-18);ctx.lineTo(cx+side*rx*1.03,cy+6);ctx.lineTo(cx+side*rx*.65,cy+30);ctx.closePath();ctx.fill()}ctx.fillStyle="#fff3b1";ctx.beginPath();ctx.arc(cx,cy+14,11+f*.4,0,Math.PI*2);ctx.fill()}
 // arms and feet grow into claws
 ctx.strokeStyle=f>=5?"#a66c29":"#d99b37";ctx.lineWidth=f>=10?15:11;ctx.lineCap="round";ctx.beginPath();ctx.moveTo(cx-rx*.8,cy+18);ctx.lineTo(cx-rx-26,cy+44+Math.sin(t*5)*5);ctx.moveTo(cx+rx*.8,cy+18);ctx.lineTo(cx+rx+26,cy+44-Math.sin(t*5)*5);ctx.stroke();
 ctx.fillStyle="#8b5425";for(let side of [-1,1]){ctx.beginPath();ctx.ellipse(cx+side*28,cy+ry-2,18,9,side*.1,0,Math.PI*2);ctx.fill()}
 // face gets extra eyes, brows and markings
 const eyes=f>=10?3:f>=6?2:1,eyeY=cy-8;ctx.fillStyle=f>=12?"#39205b":"#38271f";for(let i=0;i<eyes;i++){const yy=eyeY+(i-(eyes-1)/2)*17;ctx.beginPath();ctx.ellipse(cx-20,yy,6,9,0,0,Math.PI*2);ctx.ellipse(cx+20,yy,6,9,0,0,Math.PI*2);ctx.fill()}
 ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(cx-22,eyeY-3,2.5,0,Math.PI*2);ctx.arc(cx+18,eyeY-3,2.5,0,Math.PI*2);ctx.fill();
 ctx.strokeStyle="#75421c";ctx.lineWidth=4;ctx.beginPath();if(f>=7){ctx.moveTo(cx-13,cy+17);ctx.lineTo(cx-5,cy+23);ctx.lineTo(cx+5,cy+23);ctx.lineTo(cx+13,cy+17)}else ctx.arc(cx,cy+12,12,.2,Math.PI-.2);ctx.stroke();
 if(f>=3){ctx.fillStyle=f>=12?"#f3e7ff":"#fff0c1";for(let side of [-1,1]){ctx.beginPath();ctx.moveTo(cx+side*25,cy-ry+10);ctx.lineTo(cx+side*40,cy-ry-48-(f>=8?15:0));ctx.lineTo(cx+side*48,cy-ry+7);ctx.closePath();ctx.fill()}}
 if(f>=6){ctx.fillStyle=f>=12?"#c6a0ff":"#f6a14a";ctx.beginPath();ctx.moveTo(cx-rx*.65,cy-ry*.65);ctx.lineTo(cx-rx*.95,cy-ry-38);ctx.lineTo(cx-rx*.2,cy-ry*.75);ctx.lineTo(cx,cy-ry-58);ctx.lineTo(cx+rx*.2,cy-ry*.75);ctx.lineTo(cx+rx*.95,cy-ry-38);ctx.lineTo(cx+rx*.65,cy-ry*.65);ctx.fill()}
 if(f>=10){ctx.strokeStyle=f>=12?"#e3c9ff":"#fff0a0";ctx.lineWidth=7;ctx.beginPath();ctx.ellipse(cx,cy-ry-39,rx*.65,17,0,0,Math.PI*2);ctx.stroke()}
 if(f>=14){ctx.fillStyle="#fff2b0";ctx.beginPath();ctx.moveTo(cx-34,cy-ry-48);ctx.lineTo(cx-20,cy-ry-88);ctx.lineTo(cx,cy-ry-57);ctx.lineTo(cx+20,cy-ry-88);ctx.lineTo(cx+34,cy-ry-48);ctx.closePath();ctx.fill()}
 if(flash>0){ctx.strokeStyle="#fff";ctx.lineWidth=7;ctx.beginPath();ctx.arc(cx,cy,rx+20+Math.sin(t*24)*8,0,Math.PI*2);ctx.stroke();flash=Math.max(0,flash-.025)}
 if(pop>0){ctx.save();ctx.globalAlpha=pop;ctx.fillStyle="#fff4a8";ctx.font="900 30px sans-serif";ctx.textAlign="center";ctx.shadowColor="#ffe06b";ctx.shadowBlur=18;ctx.fillText("NEW FORM UNLOCKED!",380,45);ctx.restore();pop=Math.max(0,pop-.012)}
}
function update(){
 const fi=form(),max=enemyMax(),pct=Math.max(0,data.enemyHp/max*100),world=data.stage<=10?"SUNLIT FIELD":data.stage<=20?"NINJA DOJO":data.stage<=30?"SHADOW TEMPLE":"VERITY THRONE";
 $v("vPower").textContent=Math.floor(data.power).toLocaleString();$v("vEvo").textContent=Math.floor(data.evolution).toLocaleString();$v("vWins").textContent=data.wins.toLocaleString();$v("vStage").textContent=data.stage+" / 40";$v("vRank").textContent="FORM "+String(fi+1).padStart(2,"0");$v("vWorld").textContent=world;$v("vForm").textContent=forms[fi];$v("vFormBar").style.width=(data.evolution%25/25*100)+"%";$v("vNext").textContent=(25-data.evolution%25).toFixed(0)+" points until the next evolution";
 $v("vEnemyName").textContent=data.stage%5===0?"BOSS · "+["NINJA LORD","WRAITH KING","ONI WARLORD","VERITY CLONE"][Math.floor((data.stage-1)/10)%4]:"STAGE "+data.stage+" GUARDIAN";$v("vEnemyText").textContent="Your Verity power boosts every attack. Clear all 40 stages to reach the throne.";$v("vEnemyBar").style.width=pct+"%";$v("vEnemyHp").textContent=Math.ceil(data.enemyHp)+" / "+max+" HP";$v("vUpgradeText").textContent="Trainers: "+data.auto+" · "+data.auto+" power/sec · permanent rebirth multiplier ×"+multiplier().toFixed(1);
 const a=50+data.auto*35,b=125+data.auto*65;root.querySelector('[data-action="trainer"]').textContent="BUY TRAINER · "+a+" POWER";root.querySelector('[data-action="trainer"]').disabled=data.power<a;root.querySelector('[data-action="boost"]').textContent="EVOLUTION BOOST · "+b+" POWER";root.querySelector('[data-action="boost"]').disabled=data.power<b;root.querySelector('[data-action="rebirth"]').disabled=data.stage<20;
 if(fi!==lastForm){lastForm=fi;pop=1;flash=.8;hitFlash=.4}drawCreature();save();
}
function fight(){const dmg=Math.max(1,Math.floor(data.power*multiplier()*.35)+Math.max(1,Math.floor((data.evolution+1)/8)));data.enemyHp-=dmg;hitFlash=.3;if(data.enemyHp<=0){data.wins++;data.power+=Math.round((20+data.stage*7)*multiplier());data.evolution+=12;if(data.stage<40)data.stage++;data.enemyHp=enemyMax();$v("vEnemyText").textContent="STAGE CLEARED! +1 WIN · POWER REWARD"}else $v("vEnemyText").textContent="VERITY HIT FOR "+dmg+" DAMAGE!";update()}
function click(e){
 if(e.target.id==="vOrb"){data.power+=multiplier();data.evolution+=.15;update();tone(620,.045,"triangle",.03);return}
 const b=e.target.closest("[data-action]");if(!b)return;const a=b.dataset.action;
 if(a==="fight")fight();
 if(a==="trainer"){const cost=50+data.auto*35;if(data.power>=cost){data.power-=cost;data.auto++}}
 if(a==="boost"){const cost=125+data.auto*65;if(data.power>=cost){data.power-=cost;data.power+=Math.floor(35*multiplier());data.evolution+=10}}
 if(a==="rebirth"&&data.stage>=20){data.rebirths++;data.power=0;data.evolution=0;data.stage=1;data.enemyHp=enemyMax();data.auto=0;$v("vEnemyText").textContent="REBIRTH COMPLETE · PERMANENT POWER MULTIPLIER INCREASED"}
 update();
}
root.addEventListener("click",click);const timer=setInterval(()=>{data.evolution+=1;data.power+=data.auto*multiplier();update()},1000);update();
let animation=0;function loop(){if(!root.isConnected||!root.querySelector("#vCanvas"))return;drawCreature();animation=requestAnimationFrame(loop)}animation=requestAnimationFrame(loop);
clean=()=>{clearInterval(timer);cancelAnimationFrame(animation);root.removeEventListener("click",click);save()};
}



/* Supabase player accounts + per-game global leaderboards.
   The public anon key belongs in the browser; never put a service-role key here. */
(()=>{
 window.sigeonGames=games;
 const url=window.SIGEON_SUPABASE_URL||"",key=window.SIGEON_SUPABASE_ANON_KEY||"";
 const configured=url.startsWith("https://")&&key&&!key.includes("PASTE_YOUR_");
 window.sigeonRequireLogin=!!configured;
 window.sigeonSession=null;
 let client=null,authMode="login",leaderboardGame=null;const explicitScores={},scoreUploadAt={};
 const byId=id=>document.getElementById(id);
 const gate=byId("accountGate"),panel=byId("leaderboardPanel");
 function showAccountGate(){if(gate)gate.classList.add("open");document.body.style.overflow="hidden"}
 function hideAccountGate(){if(gate)gate.classList.remove("open");document.body.style.overflow=""}
 window.showAccountGate=showAccountGate;
 function authMessage(message,error=false){const el=byId("accountMessage");if(el){el.textContent=message;el.style.color=error?"#ff9b9b":"#8edcff"}}
 function setAuthMode(mode){
  authMode=mode;
  document.querySelectorAll("[data-auth-mode]").forEach(b=>b.classList.toggle("active",b.dataset.authMode===mode));
  byId("usernameWrap").hidden=mode!=="signup";
  byId("accountUsername").required=mode==="signup";
  byId("accountPassword").autocomplete=mode==="signup"?"new-password":"current-password";
  byId("accountSubmit").textContent=mode==="signup"?"CREATE ACCOUNT":"LOG IN";
  byId("accountTitle").textContent=mode==="signup"?"Create your player account.":"Welcome to the arena.";
  authMessage("");
 }
 function escapeText(value){return String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
 async function saveGameScore(gameId,score){
  const session=window.sigeonSession;if(!session||!client||!gameId||!Number.isSafeInteger(score)||score<0)return;
  const {error}=await client.from("game_scores").upsert({game_id:gameId,user_id:session.user.id,score,updated_at:new Date().toISOString()},{onConflict:"game_id,user_id"});
  if(error)throw error;
  if(gameId==="clicker")await refreshCosmicRank();
  if(panel?.classList.contains("open")){byId("leaderboardMessage").textContent="Your score was saved automatically.";await refreshLeaderboard()}
 }
 async function refreshCosmicRank(){
  if(!client||!window.sigeonSession){window.sigeonCosmicMultiplier=1;return 1}
  const {data,error}=await client.from("game_scores").select("user_id,score").eq("game_id","clicker").order("score",{ascending:false}).limit(3);
  if(error)throw error;
  const rank=(data||[]).findIndex(row=>row.user_id===window.sigeonSession.user.id);
  const multiplier=rank===0?3:rank===1?2:rank===2?1.5:1;
  window.sigeonCosmicMultiplier=multiplier;window.sigeonCosmicRank=rank<0?null:rank+1;return multiplier;
 }
 window.sigeonRefreshCosmicRank=refreshCosmicRank;
 window.sigeonRecordScore=(gameId,value)=>{
  const score=Math.max(0,Math.floor(Number(value)));
  if(!gameId||!Number.isSafeInteger(score)||!Number.isFinite(score))return Promise.resolve(false);
  explicitScores[gameId]=Math.max(explicitScores[gameId]||0,score);
  const now=Date.now();if(now-(scoreUploadAt[gameId]||0)<10000)return Promise.resolve(true);
  scoreUploadAt[gameId]=now;
  return saveGameScore(gameId,explicitScores[gameId]).then(()=>true).catch(err=>{console.error("Score upload failed:",err);return false});
 };
 function niceScore(n){return Number(n).toLocaleString()}
 async function loadPlayer(session){
  window.sigeonSession=session;
  if(!session){showAccountGate();return}
  const {data,error}=await client.from("player_profiles").select("username").eq("id",session.user.id).maybeSingle();
  if(error){authMessage("Could not load player profile: "+error.message,true);showAccountGate();return}
  const username=data?.username||session.user.user_metadata?.username||"PLAYER";
  refreshCosmicRank().catch(err=>console.warn("Could not load Cosmic Clicker rank:",err));
  window.sigeonUsername=username;
  const avatar=byId("accountAvatar")||document.querySelector(".avatar");
  if(avatar){avatar.textContent=username.slice(0,1).toUpperCase();avatar.title=username}
  const chip=document.querySelector(".player-chip");
  if(chip)chip.title="Signed in as "+username;
  hideAccountGate();
 }

 async function openAccountPanel(){
  const session=window.sigeonSession;if(!session){showAccountGate();return}
  const username=window.sigeonUsername||session.user.user_metadata?.username||"PLAYER";
  byId("accountPanelTitle").textContent=username;
  byId("accountEmailText").textContent=session.user.email||"";
  const progress=profileProgress();
  byId("statLevel").textContent=progress.level.toLocaleString();
  byId("statXp").textContent=Number(profile.xp||0).toLocaleString();
  byId("statGames").textContent=Number(profile.totalGames||0).toLocaleString();
  byId("statStreak").textContent=Number(profile.streak||0).toLocaleString()+" days";
  byId("statScores").textContent="…";byId("statBest").textContent="…";
  byId("accountPanelMessage").textContent="";
  byId("accountPanel").classList.add("open");document.body.style.overflow="hidden";
  const {count,error}=await client.from("game_scores").select("id",{count:"exact",head:true}).eq("user_id",session.user.id);
  byId("statScores").textContent=error?"—":Number(count||0).toLocaleString();
  const best=await client.from("game_scores").select("score").eq("user_id",session.user.id).order("score",{ascending:false}).limit(1).maybeSingle();
  byId("statBest").textContent=best.data?niceScore(best.data.score):"—";
 }
 function closeAccountPanel(){byId("accountPanel").classList.remove("open");document.body.style.overflow=""}
 async function refreshLeaderboard(){
  const rows=byId("leaderboardRows");rows.innerHTML="<p>Loading scores...</p>";
  const {data,error}=await client.from("game_scores").select("score,user_id").eq("game_id",leaderboardGame).order("score",{ascending:false}).limit(25);
  if(error){rows.innerHTML='<p class="account-message">Could not load leaderboard: '+escapeText(error.message)+'</p>';return}
  if(!data?.length){rows.innerHTML="<p>No scores yet. Be the first to claim the top spot!</p>";return}
  const ids=[...new Set(data.map(x=>x.user_id))];
  const {data:profiles}=await client.from("player_profiles").select("id,username").in("id",ids);
  const names=new Map((profiles||[]).map(p=>[p.id,p.username]));
  const prizes=leaderboardGame==="clicker"?["🥇 3× PRODUCTION","🥈 2× PRODUCTION","🥉 1.5× PRODUCTION"]:[];
  rows.innerHTML=data.map((entry,index)=>'<div class="leaderboard-row"><span class="leaderboard-rank">#'+(index+1)+'</span><span class="leaderboard-player">'+escapeText(names.get(entry.user_id)||"Unknown player")+(prizes[index]?'<small class="cosmic-prize-tag">'+prizes[index]+'</small>':"")+'</span><b class="leaderboard-score">'+niceScore(entry.score)+'</b></div>').join("");
  if(leaderboardGame==="clicker")refreshCosmicRank().catch(()=>{});
 }
 async function openLeaderboard(){
  if(!window.sigeonSession){showAccountGate();return}
  if(!window.activeGameForLeaderboard){return}
  leaderboardGame=window.activeGameForLeaderboard;
  const game=(window.sigeonGames||[]).find(g=>g.id===leaderboardGame);
  byId("leaderboardTitle").textContent=leaderboardGame==="clicker"?"Cosmic Clicker · Galactic Rankings":"Leaderboard";
  byId("leaderboardRewards").hidden=leaderboardGame!=="clicker";
  byId("leaderboardGameName").textContent=game?game.name:leaderboardGame;
  byId("leaderboardMessage").textContent="";
  panel.classList.add("open");
  await refreshLeaderboard();
 }
 document.addEventListener("click",e=>{
  const mode=e.target.closest("[data-auth-mode]");if(mode)setAuthMode(mode.dataset.authMode);
  if(e.target.closest("#leaderboard")){e.preventDefault();openLeaderboard()}
  if(e.target.closest("#leaderboardClose"))panel.classList.remove("open");
  if(e.target.closest("#openAccount")||e.target.closest(".player-chip")){e.preventDefault();openAccountPanel()}
  if(e.target.closest("#accountPanelClose"))closeAccountPanel();
  if(e.target.closest("#accountSignOut")){client.auth.signOut().then(({error})=>{if(error){byId("accountPanelMessage").textContent=error.message;return}closeAccountPanel();window.sigeonUsername=null;showAccountGate();authMessage("You have been logged out.")})}

 });
 byId("accountForm").addEventListener("submit",async e=>{
  e.preventDefault();if(!client)return;
  const email=byId("accountEmail").value.trim(),password=byId("accountPassword").value;
  const username=byId("accountUsername").value.trim();
  byId("accountSubmit").disabled=true;authMessage(authMode==="signup"?"Creating your account...":"Logging you in...");
  try{
   if(authMode==="signup"){
    if(!/^[A-Za-z0-9_]{3,18}$/.test(username)){authMessage("Username must be 3–18 characters: letters, numbers or underscores.",true);return}
    const {data,error}=await client.auth.signUp({email,password,options:{data:{username},emailRedirectTo:window.location.origin+window.location.pathname}});
    if(error)throw error;
    if(data.session){await loadPlayer(data.session);authMessage("Account created. Welcome, "+username+"!")}
    else authMessage("Account created! Check your email to confirm it, then log in here.");
   }else{
    const {data,error}=await client.auth.signInWithPassword({email,password});
    if(error)throw error;await loadPlayer(data.session);
   }
  }catch(err){authMessage(err.message||"Something went wrong. Please try again.",true)}
  finally{byId("accountSubmit").disabled=false}
 });
 async function autoSubmitCurrentScore(){
  const session=window.sigeonSession,gameId=window.activeGameForLeaderboard;
  if(!session||!gameId||!client)return;
  if(explicitScores[gameId]!==undefined){try{await saveGameScore(gameId,explicitScores[gameId])}catch(err){console.error("Explicit score submission failed:",err)}return}
  const stage=byId("stage");
  if(!stage)return;
  const candidates=[...stage.querySelectorAll('[id*="score" i],[class*="score" i],[data-score]')];
  let values=[];
  for(const el of candidates){
   const id=(el.id||"").toLowerCase();
   if(id.includes("best")||id==="sgscore")continue;
   const raw=el.getAttribute("data-score")||el.textContent||"";
   const match=String(raw).replace(/,/g,"").match(/-?\d+(?:\.\d+)?/);
   if(match){const n=Number(match[0]);if(Number.isSafeInteger(n)&&n>=0)values.push(n)}
  }
  if(!values.length){
   const text=stage.innerText||"";
   const matches=[...text.matchAll(/(?:^|\b)SCORE\s*[:：]?\s*([0-9][0-9,]*)/gim)];
   for(const m of matches){const n=Number(m[1].replace(/,/g,""));if(Number.isSafeInteger(n)&&n>=0)values.push(n)}
  }
  if(!values.length)return;
  const score=Math.max(...values);
  try{
   await saveGameScore(gameId,score);
  }catch(err){console.error("Automatic leaderboard submission failed:",err);if(panel?.classList.contains("open"))byId("leaderboardMessage").textContent="Could not save score: "+(err.message||"try again later")}
 }
 window.sigeonAutoSubmitScore=autoSubmitCurrentScore;
 if(!configured||!window.supabase?.createClient){
  // Keep the arcade playable until the owner adds their Supabase project keys.
  if(gate){gate.classList.remove("open")}
  console.info("Sigeon Pex accounts are waiting for Supabase project URL and public anon key.");
  return;
 }
 client=window.supabase.createClient(url,key);
 setAuthMode("login");
 showAccountGate();
 client.auth.onAuthStateChange((_event,session)=>{window.sigeonSession=session; if(session)queueMicrotask(()=>loadPlayer(session));else showAccountGate()});
 client.auth.getSession().then(({data,error})=>{if(error){authMessage(error.message,true);showAccountGate()}else loadPlayer(data.session)});
})();
