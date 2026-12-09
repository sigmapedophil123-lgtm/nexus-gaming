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
function openGame(id){active=id;sessionStarted=Date.now();recent=[id,...recent.filter(x=>x!==id)].slice(0,15);localStorage.setItem("nx-recent",JSON.stringify(recent));let g=games.find(x=>x.id===id);$("#gameTitle").textContent=g.name;$("#description").textContent=g.desc;$("#playing").textContent="NOW PLAYING · "+g.cat.toUpperCase();$("#overlay").classList.add("open");launch(id)}
function closeGame(){
 if(!active&&!$("#overlay").classList.contains("open"))return;
 finishSession();
 if(clean){try{clean()}catch(err){console.error("Game cleanup:",err)}}
 clean=null;
 $("#stage").innerHTML="";
 $("#overlay").classList.remove("open");
 active=null;
 sessionStarted=0;
}
document.addEventListener("click",e=>{if(e.target.closest("#close")){e.preventDefault();e.stopPropagation();closeGame()}},true);
$("#overlay").addEventListener("click",e=>{if(e.target===$("#overlay"))closeGame()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&active){e.preventDefault();closeGame()}});
$("#restart").addEventListener("click",()=>{if(active)launch(active)});
function menu(title,desc,label,fn){$("#stage").innerHTML='<div class="menu"><h3>'+title+'</h3><p>'+desc+'</p><button id="startGame">'+label+'</button></div>';$("#startGame").onclick=fn}
function canvas(w=500,h=340){$("#stage").innerHTML='<canvas width="'+w+'" height="'+h+'"></canvas>';return $("#stage canvas")}
function launch(id){
 if(clean)clean();clean=null;
 const hints={snake:"Arrow keys / WASD",pong:"W/S or ↑/↓","2048":"Arrow keys or WASD",memory:"Click two cards to match",reaction:"Click when green",clicker:"Click the glowing star",breakout:"Move with ← → or A/D",mines:"Click safe tiles · right-click to flag",tictactoe:"Click a square · two players",aim:"Click the targets",whack:"Click the mole",lights:"Click tiles to switch neighbours",math:"Choose the correct answer",coin:"Choose heads or tails",dodge:"Move with ← → or A/D",color:"Repeat the sequence",drift:"← → to steer · collect blue checkpoints",platform:"A/D or ← → to move · Space/W to jump",towerdef:"Click empty build pads to place turrets",dungeon:"Arrow keys / WASD to explore",goalkeeper:"Choose where to dive for each penalty",wordsmith:"Type the displayed word and press Enter",safecode:"Enter a 4-digit code · green = right place",bubble:"Click bubbles before they escape",sukunagojo:"A/D move · J attack · K cursed technique · Space dash",verity:"Tap Verity to gain power · evolve every second · defeat 40 stages"};
 $("#hint").textContent=hints[id]||"";
 ({snake,pong,"2048":game2048,memory,reaction,clicker,breakout,mines,tictactoe,aim,whack,lights,math,coin,dodge,color,flappy,invaders,runner,stack,rps,typing,higher,simon,defender,sudoku,drift,platform,towerdef,dungeon,goalkeeper,wordsmith,safecode,bubble,sukunagojo,verity}[id]||snake)();
}

function drift(){
menu("DRIFT CIRCUIT","A full three-lap arcade race. Pass rivals, collect nitro and avoid road hazards. ← → / A D to steer, SPACE to boost.","START RACE",()=>{
const c=canvas(600,360),g=c.getContext("2d");let x=300,score=0,lap=1,progress=0,boost=100,hp=3,items=[],keys={},raf,alive=true,last=0,spawn=0,shake=0,invuln=0,flash=0;
$("#stage").insertAdjacentHTML("beforeend",'<div class="extra-hud"><span>LAP<b id="drLap">1 / 3</b></span><span>CHECKPOINTS<b id="drScore">0</b></span><span>NITRO<b id="drBoost">100%</b></span><span>CAR<b id="drHp">♥♥♥</b></span></div>');
function kd(e){keys[e.key.toLowerCase()]=true;if(e.key.startsWith("Arrow")||e.code==="Space")e.preventDefault()}function ku(e){keys[e.key.toLowerCase()]=false}
window.addEventListener("keydown",kd);window.addEventListener("keyup",ku);
function end(win){alive=false;g.fillStyle="#07111ddd";g.fillRect(0,0,600,360);g.textAlign="center";g.fillStyle=win?"#8ef0c2":"#ff8b8b";g.font="bold 34px sans-serif";g.fillText(win?"🏆 RACE COMPLETE!":"WRECKED!",300,155);g.fillStyle="white";g.font="bold 20px sans-serif";g.fillText("SCORE "+score+" · LAP "+Math.min(lap,3)+"/3",300,195);g.font="15px sans-serif";g.fillText(win?"PERFECT DRIVE. RUN IT BACK.":"REPAIR YOUR RIDE AND TRY AGAIN.",300,228)}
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
raf=requestAnimationFrame(frame);clean=()=>{alive=false;cancelAnimationFrame(raf);window.removeEventListener("keydown",kd);window.removeEventListener("keyup",ku)};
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
function finish(){alive=false;g.fillStyle="#081323dd";g.fillRect(0,0,600,360);g.textAlign="center";g.fillStyle="#9af4cb";g.font="bold 32px sans-serif";g.fillText("SKYBOUND COMPLETE!",300,145);g.fillStyle="white";g.font="bold 20px sans-serif";g.fillText("GEMS "+score+" · ALL 3 STAGES CLEARED",300,190);g.font="15px sans-serif";g.fillText("YOU MADE IT TO THE SUMMIT.",300,225)}
function frame(t){if(!alive)return;let dt=Math.min(.033,(t-last)/1000||.016);last=t;p.inv=Math.max(0,p.inv-dt);flash=Math.max(0,flash-dt);
let dir=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0);p.vx=dir*230;p.x+=p.vx*dt;if((keys[" "]||keys.w||keys.arrowup)&&p.on){p.vy=-490;p.on=false;tone(520,.06)}
let oldY=p.y;p.vy=Math.min(650,p.vy+1250*dt);p.y+=p.vy*dt;p.on=false;
for(const q of world.plats){let [px,py,pw]=q;if(p.vy>=0&&p.x+19>px&&p.x+3<px+pw&&oldY+27<=py&&p.y+27>=py){p.y=py-27;p.vy=0;p.on=true}}
for(const gem of world.gems)if(!gem.got&&Math.hypot(p.x+10-gem.x,p.y+12-gem.y)<24){gem.got=true;score+=1;tone(900,.06)}
for(const e of world.enemies){if(!e.alive)continue;e.x+=e.dir*75*dt;if(Math.abs(e.x-e.startX)>60)e.dir*=-1;if(Math.hypot(p.x+10-e.x,p.y+14-e.y)<25){if(p.vy>80&&p.y+27<e.y+20){e.alive=false;p.vy=-300;score+=2}else if(p.inv<=0){lives--;p.inv=1.4;p.vy=-220;if(lives<=0){alive=false;break}}}}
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
load(0);raf=requestAnimationFrame(frame);clean=()=>{alive=false;cancelAnimationFrame(raf);window.removeEventListener("keydown",kd);window.removeEventListener("keyup",ku)};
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
else if(enemies.length===0){between+=dt;if(between>2.5){if(wave>=12){alive=false;draw();g.fillStyle="#07111ddd";g.fillRect(0,0,720,420);g.textAlign="center";g.fillStyle="#a1f3c6";g.font="bold 36px sans-serif";g.fillText("FRONTIER SAVED!",360,185);g.fillStyle="white";g.font="18px sans-serif";g.fillText("12 WAVES · "+kills+" KILLS · SCORE "+fmt(score),360,220);return}wave++;spawned=0;between=0;bossSpawned=false;gold+=45+wave*8;}}
enemies.forEach(e=>{if(e.hp<=0)return;if(Date.now()<freezeUntil){e.slow=.45}else e.slow=Math.max(0,e.slow-dt);let target=path[Math.min(e.route+1,path.length-1)],dx=target.x-e.x,dy=target.y-e.y,d=Math.hypot(dx,dy);if(d<4){e.route++;if(e.route>=path.length-1){e.hp=0;lives--}}else{let slow=Date.now()<freezeUntil?.12:e.slow>0?.48:1;e.x+=dx/d*e.speed*slow*dt;e.y+=dy/d*e.speed*slow*dt}});
towers.forEach(t=>{t.cool-=dt;if(t.cool<=0){let e=targetFor(t);if(e){t.angle=Math.atan2(e.y-t.y,e.x-t.x);let sp=specs[t.type];shots.push({x:t.x,y:t.y,target:e,damage:t.damage,type:t.type,color:sp.color,speed:t.type==="sniper"?520:t.type==="rapid"?430:300,radius:t.type==="splash"?6:4});t.cool=t.rate}}});
shots.forEach(s=>{let e=s.target;if(!e||e.hp<=0){s.dead=true;return}let dx=e.x-s.x,dy=e.y-s.y,d=Math.hypot(dx,dy);if(d<9){s.dead=true;if(s.type==="frost"){e.slow=2.2;effects.push({x:e.x,y:e.y,r:18,life:.35,color:"#a6caff"})}else if(s.type==="splash"){enemies.forEach(o=>{if(Math.hypot(o.x-e.x,o.y-e.y)<55)hit(o,s.damage)});effects.push({x:e.x,y:e.y,r:55,life:.35,color:"#ffb26d"})}else hit(e,s.damage)}else{s.x+=dx/d*s.speed*dt;s.y+=dy/d*s.speed*dt}});
shots=shots.filter(s=>!s.dead);enemies=enemies.filter(e=>e.hp>0);effects.forEach(e=>{e.life-=dt;e.r+=180*dt});effects=effects.filter(e=>e.life>0);bombCooldown=Math.max(0,bombCooldown-dt);
draw();if(lives<=0){alive=false;g.fillStyle="#07111ddd";g.fillRect(0,0,720,420);g.textAlign="center";g.fillStyle="#ff9aa8";g.font="bold 36px sans-serif";g.fillText("THE FRONTIER FELL",360,185);g.fillStyle="white";g.font="18px sans-serif";g.fillText("REACHED WAVE "+wave+" · "+kills+" KILLS · SCORE "+fmt(score),360,220);return}
raf=requestAnimationFrame(frame)}
function click(e){let r=c.getBoundingClientRect(),x=(e.clientX-r.left)*720/r.width,y=(e.clientY-r.top)*420/r.height,i=pads.findIndex(p=>Math.hypot(x-p.x,y-p.y)<25);if(i<0)return;selected=i;let tower=towers.find(z=>z.pad===i);if(!tower){let spec=specs[build];if(gold>=spec.cost){gold-=spec.cost;towers.push({x:pads[i].x,y:pads[i].y,pad:i,type:build,level:1,damage:spec.damage,range:spec.range,rate:spec.rate,cool:0,angle:-Math.PI/2,upCost:Math.floor(spec.cost*.8),spent:spec.cost})}}uiRefresh()}
c.addEventListener("click",click);ui();uiRefresh();draw();raf=requestAnimationFrame(frame);
clean=()=>{alive=false;cancelAnimationFrame(raf);c.removeEventListener("click",click)};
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
function finish(win){alive=false;g.fillStyle="#07111ddd";g.fillRect(0,0,600,360);g.textAlign="center";g.fillStyle=win?"#9af4c8":"#ff9aa8";g.font="bold 32px sans-serif";g.fillText(win?"DUNGEON CLEARED!":"YOU WERE CAUGHT!",300,155);g.fillStyle="white";g.font="17px sans-serif";g.fillText("FLOORS "+(floor+1)+"/3 · POTIONS "+score+" · STEPS "+steps,300,195);g.textAlign="left"}
function turnMonsters(){for(const m of monsters){let dx=player.x-m.x,dy=player.y-m.y;if(Math.abs(dx)+Math.abs(dy)<=5){m.alert=true;let options=[[Math.sign(dx),0],[0,Math.sign(dy)],[0,0]].filter(d=>d[0]||d[1]).sort(()=>Math.random()-.5);for(const d of options){let nx=m.x+d[0],ny=m.y+d[1];if(grid[ny]?.[nx]&&grid[ny][nx]!=="#"&&!monsters.some(o=>o!==m&&o.x===nx&&o.y===ny)){m.x=nx;m.y=ny;break}}}else if(Math.random()<.35){let dirs=[[1,0],[-1,0],[0,1],[0,-1]].sort(()=>Math.random()-.5);for(const d of dirs){let nx=m.x+d[0],ny=m.y+d[1];if(grid[ny]?.[nx]&&grid[ny][nx]!=="#"&&!monsters.some(o=>o!==m&&o.x===nx&&o.y===ny)){m.x=nx;m.y=ny;break}}}}}
function move(e){const d={ArrowUp:[0,-1],w:[0,-1],ArrowDown:[0,1],s:[0,1],ArrowLeft:[-1,0],a:[-1,0],ArrowRight:[1,0],d:[1,0]}[e.key];if(!d||!alive)return;e.preventDefault();let nx=player.x+d[0],ny=player.y+d[1],v=grid[ny]?.[nx];if(!v||v==="#")return;player={x:nx,y:ny};steps++;
if(v==="K"){key=true;grid[ny][nx]=".";tone(900,.1)}
if(v==="P"){hp=Math.min(3,hp+1);score++;grid[ny][nx]=".";tone(700,.1)}
if(v==="E"){if(key){if(floor===2){draw();finish(true);return}else{load(floor+1);draw();return}}else{player.x-=d[0];player.y-=d[1]}}
turnMonsters();if(monsters.some(m=>m.x===player.x&&m.y===player.y)){hp--;monsters=monsters.filter(m=>m.x!==player.x||m.y!==player.y);if(hp<=0){draw();finish(false);return}}
draw()}
load(0);draw();window.addEventListener("keydown",move);clean=()=>{alive=false;window.removeEventListener("keydown",move)};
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
$("#stage").innerHTML='<div style="width:min(480px,100%);text-align:center;color:#eaf5ff"><div class="extra-hud"><span>TIME<b id="wsTime">60</b></span><span>SCORE<b id="wsScore">0</b></span><span>STREAK<b id="wsStreak">0</b></span></div><h2 id="wsTarget" style="font:700 38px Space Grotesk;color:#9bdcff"></h2><input id="wsInput" autocomplete="off" spellcheck="false" style="width:100%;padding:14px;border-radius:8px;background:#1a3045;border:1px solid #5b86a4;color:white;font-size:20px;text-align:center"><p id="wsMsg" style="color:#9bb3c8">Type the word and press Enter</p></div>';let inp=$("#wsInput");function next(){word=words[Math.random()*words.length|0];$("#wsTarget").textContent=word;inp.value="";inp.focus()}function submit(e){if(e.key!=="Enter"||done)return;if(inp.value.trim().toLowerCase()===word){score+=word.length*2+streak*3;streak++;$("#wsMsg").textContent="PERFECT!";tone(820,.05)}else{streak=0;$("#wsMsg").textContent="Missed it — streak reset."}$("#wsScore").textContent=score;$("#wsStreak").textContent=streak;next()}inp.addEventListener("keydown",submit);next();timer=setInterval(()=>{time--;$("#wsTime").textContent=time;if(time<=0){done=true;clearInterval(timer);$("#stage").insertAdjacentHTML("beforeend",'<h2 style="color:#fff;text-align:center">TIME UP · '+score+' POINTS</h2><button id="wsAgain">PLAY AGAIN</button>');$("#wsAgain").onclick=()=>launch("wordsmith")}},1000);clean=()=>{done=true;clearInterval(timer);inp.removeEventListener("keydown",submit)};
});
}

function safecode(){
menu("SAFE CRACKER: SECURITY VAULT","Crack the secret four-digit code. Green = right digit and place; yellow = right digit, wrong place. Eight attempts. Duplicate digits are allowed.","CRACK THE SAFE",()=>{
let code=Array.from({length:4},()=>Math.random()*10|0),rows=[],done=false;function draw(msg="Attempts left: "+(8-rows.length)){$("#stage").innerHTML='<div style="width:min(440px,100%);text-align:center;color:#eaf5ff"><h2 style="font:700 25px Space Grotesk">🔐 SECURITY TERMINAL</h2><p style="color:#9bb3c8">Four digits · 8 attempts · duplicates allowed</p>'+rows.map(r=>'<p style="font:700 17px monospace;letter-spacing:5px">'+r.guess+'　<span style="color:#a8e7c7">'+r.exact+' green</span> <span style="color:#f6d17b">'+r.close+' yellow</span></p>').join("")+'<input id="codeGuess" inputmode="numeric" maxlength="4" placeholder="0000" style="padding:13px;width:160px;text-align:center;font-size:23px;letter-spacing:7px;background:#172b3d;color:white;border:1px solid #56748d;border-radius:8px"><button class="extra-action" id="codeTry">SUBMIT</button><p id="codeMsg">'+msg+'</p></div>';$("#codeTry").onclick=()=>{if(done)return;let guess=$("#codeGuess").value;if(!/^\d{4}$/.test(guess)){$("#codeMsg").textContent="Enter exactly four digits.";return}let exact=0,close=0,remaining={};for(let i=0;i<4;i++){if(+guess[i]===code[i])exact++;else remaining[code[i]]=(remaining[code[i]]||0)+1}for(let i=0;i<4;i++)if(+guess[i]!==code[i]&&remaining[+guess[i]]>0){close++;remaining[+guess[i]]--}rows.push({guess,exact,close});if(exact===4){done=true;draw("SAFE OPENED! PERFECT CRACK.");return}if(rows.length>=8){done=true;draw("LOCKED OUT. CODE: "+code.join(""));return}draw()}}draw();
});
}

function bubble(){
menu("BUBBLE LAB: POP CHALLENGE","Pop bubbles before they escape. Small bubbles are worth more, gold bubbles multiply your score and red bubbles cost a life. 45 seconds.","START BUBBLE RUN",()=>{
const c=canvas(600,360),g=c.getContext("2d");let bubbles=[],score=0,time=45,lives=3,combo=0,mult=1,spawn=0,last=0,raf,alive=true;
function add(){let r=11+Math.random()*23,roll=Math.random();bubbles.push({x:r+Math.random()*(600-2*r),y:375+r,r,vy:.7+Math.random()*1.7,dx:(Math.random()-.5)*.8,hue:roll<.12?48:roll<.25?0:190+Math.random()*100,type:roll<.12?"gold":roll<.25?"bad":"normal"})}
function click(e){let r=c.getBoundingClientRect(),x=(e.clientX-r.left)*600/r.width,y=(e.clientY-r.top)*360/r.height;for(let i=bubbles.length-1;i>=0;i--){let b=bubbles[i];if(Math.hypot(x-b.x,y-b.y)<b.r){if(b.type==="bad"){lives--;combo=0}else{combo++;mult=b.type==="gold"?3:1;score+=Math.max(1,Math.round(45/b.r))*mult+Math.floor(combo/5)*2}bubbles.splice(i,1);tone(b.type==="bad"?180:780,.06);return}}combo=0}
c.addEventListener("click",click);
function frame(t){if(!alive)return;let dt=Math.min(.04,(t-last)/1000||0);last=t;spawn+=dt;if(spawn>.34){spawn=0;add()}bubbles.forEach(b=>{b.y-=b.vy*60*dt;b.x+=b.dx*60*dt});if(bubbles.some(b=>b.y+b.r<0&&b.type!=="bad")){lives-=bubbles.filter(b=>b.y+b.r<0&&b.type!=="bad").length;bubbles=bubbles.filter(b=>b.y+b.r>=0)}else bubbles=bubbles.filter(b=>b.y+b.r>0);if(lives<=0)alive=false;
g.fillStyle="#10263d";g.fillRect(0,0,600,360);bubbles.forEach(b=>{g.beginPath();g.arc(b.x,b.y,b.r,0,7);g.fillStyle=b.type==="gold"?"#ffe17b55":b.type==="bad"?"#ff657655":"hsla("+b.hue+",85%,65%,.22)";g.fill();g.strokeStyle=b.type==="gold"?"#ffe17b":b.type==="bad"?"#ff6576":"hsla("+b.hue+",95%,78%,.9)";g.lineWidth=2;g.stroke();g.beginPath();g.arc(b.x-b.r*.3,b.y-b.r*.3,b.r*.18,0,7);g.fillStyle="#ffffffaa";g.fill()});g.fillStyle="white";g.font="bold 17px sans-serif";g.fillText("SCORE "+score+"   TIME "+time+"   LIVES "+"♥".repeat(Math.max(0,lives))+"   COMBO "+combo,14,25);
if(!alive){g.fillStyle="#07111ddd";g.fillRect(0,0,600,360);g.textAlign="center";g.fillStyle="#ff9aa8";g.font="bold 30px sans-serif";g.fillText("BUBBLE RUN OVER",300,170);g.fillStyle="white";g.font="18px sans-serif";g.fillText("FINAL SCORE "+score,300,205);g.textAlign="left";return}raf=requestAnimationFrame(frame)}
let timer=setInterval(()=>{time--;if(time<=0)alive=false},1000);raf=requestAnimationFrame(frame);clean=()=>{alive=false;clearInterval(timer);cancelAnimationFrame(raf);c.removeEventListener("click",click)};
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
function step(){if(dead||paused)return;if(queue.length)dir=queue.shift();let h={x:body[0].x+dir.x,y:body[0].y+dir.y};if(h.x<0||h.y<0||h.x>=cols||h.y>=rows||obstacles.some(o=>o.x===h.x&&o.y===h.y)||body.slice(0,-1).some(s=>s.x===h.x&&s.y===h.y)){dead=true;best=Math.max(best,score);localStorage.setItem("nx-snake-best",best);update();return}body.unshift(h);if(food&&h.x===food.x&&h.y===food.y){combo=Math.min(8,combo+1);score+=10+Math.max(0,combo-1)*2;food=spawn();if(score>=level*100){level++;addObstacles()}if(!power&&Math.random()<.2)power=spawn();best=Math.max(best,score);localStorage.setItem("nx-snake-best",best)}else if(power&&h.x===power.x&&h.y===power.y){score+=35;boost=Date.now()+6500;power=null;best=Math.max(best,score);localStorage.setItem("nx-snake-best",best)}else{body.pop();combo=0}update()}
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
function point(side){if(side==="you")you++;else cpu++;sets++;hitCount=0;update();if(you>=7||cpu>=7){over=true;$("#pgMessage").textContent=you>cpu?"VICTORY · YOU WIN THE MATCH":"MATCH LOST · RUN IT BACK";return}resetBall(side==="you"?-1:1)}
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
menu("COSMIC CLICKER","Build a star-spanning empire. Discover 10 generators, research technologies, complete missions, unlock achievements and prestige for permanent Star Shards.","ENTER THE COSMOS",()=>{
let saved={};try{saved=JSON.parse(localStorage.getItem("nx-cosmic-save")||"{}")}catch(e){}
let dust=Math.max(0,+saved.dust||0),total=Math.max(0,+saved.total||0),clickPower=Math.max(1,+saved.clickPower||1),mult=Math.max(1,+saved.mult||1),crit=Math.min(.65,+saved.crit||.04),level=+saved.level||0,owned=Array.from({length:10},(_,i)=>Math.max(0,+(saved.owned||[])[i]||0)),shards=+saved.shards||0,research=Array.isArray(saved.research)?saved.research:[],achievements=Array.isArray(saved.achievements)?saved.achievements:[],missionDay=saved.missionDay||"",missionProgress=+saved.missionProgress||0,missionClaimed=!!saved.missionClaimed;
let tick=null,saveTick=null,screen="empire",buyMode=1,boostUntil=0,boostCooldown=0,last=Date.now();
const items=[
{name:"Lunar Drone",icon:"🛰️",base:15,power:.2,desc:"Automated moon-mining fleet"},
{name:"Comet Harvester",icon:"☄️",base:90,power:1.5,desc:"Strip rare ice from comet tails"},
{name:"Nebula Lab",icon:"🧪",base:520,power:10,desc:"Turn stellar gas into energy"},
{name:"Quantum Reactor",icon:"⚛️",base:3200,power:68,desc:"Extract power from quantum foam"},
{name:"Galaxy Engine",icon:"🌌",base:18000,power:420,desc:"A galaxy-sized production line"},
{name:"Singularity Core",icon:"🕳️",base:110000,power:2800,desc:"Harness a controlled black hole"},
{name:"Dyson Swarm",icon:"☀️",base:850000,power:19000,desc:"Harvest an entire star"},
{name:"Time Foundry",icon:"⏳",base:6500000,power:145000,desc:"Forge energy from spare seconds"},
{name:"Dimension Gate",icon:"🌀",base:52000000,power:1150000,desc:"Tap into parallel universes"},
{name:"Celestial Architect",icon:"👑",base:420000000,power:9800000,desc:"Design newborn galaxies"}
];
const techs=[
{id:"tap",name:"Focused Stardust",desc:"+50% click power",cost:2,apply:()=>{clickPower*=1.5}},
{id:"engines",name:"Efficient Engines",desc:"+25% production",cost:3,apply:()=>{mult*=1.25}},
{id:"crit",name:"Quantum Luck",desc:"+8% critical chance",cost:3,apply:()=>{crit=Math.min(.65,crit+.08)}},
{id:"offline",name:"Deep Sleep Protocol",desc:"Offline earnings increased to 18 hours",cost:4,apply:()=>{}},
{id:"star",name:"Stellar Resonance",desc:"+50% all production",cost:6,apply:()=>{mult*=1.5}},
{id:"click2",name:"Nova Fingers",desc:"Double click power",cost:7,apply:()=>{clickPower*=2}},
{id:"engine2",name:"Galactic Overclock",desc:"Double all production",cost:10,apply:()=>{mult*=2}}
];
const fmt=n=>n>=1e12?(n/1e12).toFixed(2)+"T":n>=1e9?(n/1e9).toFixed(2)+"B":n>=1e6?(n/1e6).toFixed(2)+"M":n>=1e3?(n/1e3).toFixed(1)+"K":n.toFixed(n<10?1:0);
const ownedTotal=()=>owned.reduce((a,b)=>a+b,0);
const baseCps=()=>items.reduce((a,it,i)=>a+it.power*owned[i],0)*mult;
const cps=()=>baseCps()*(Date.now()<boostUntil?2:1);
const cost=i=>Math.floor(items[i].base*Math.pow(1.16,owned[i]));
function save(){try{localStorage.setItem("nx-cosmic-save",JSON.stringify({dust,total,clickPower,mult,crit,level,owned,shards,research,achievements,missionDay,missionProgress,missionClaimed,last:Date.now()}))}catch(e){}}
const day=new Date().toISOString().slice(0,10);if(missionDay!==day){missionDay=day;missionProgress=0;missionClaimed=false}
const offlineLimit=research.includes("offline")?64800:43200,offline=Math.min(offlineLimit,Math.max(0,(Date.now()-(+saved.last||Date.now()))/1000))*baseCps()*.5;dust+=offline;total+=offline;
function buyCost(i,n){let sum=0;for(let k=0;k<n;k++)sum+=Math.floor(items[i].base*Math.pow(1.16,owned[i]+k));return sum}
function amount(i){if(buyMode===1)return 1;if(buyMode===10)return 10;let n=0,c=0;while(n<1000&&c+Math.floor(items[i].base*Math.pow(1.16,owned[i]+n))<=dust){c+=Math.floor(items[i].base*Math.pow(1.16,owned[i]+n));n++}return n}
function unlock(id){if(!achievements.includes(id)){achievements.push(id);shards+=1}}
function achievementCheck(){if(total>=100)unlock("first100");if(total>=10000)unlock("tenk");if(total>=1000000)unlock("million");if(ownedTotal()>=10)unlock("collector");if(ownedTotal()>=100)unlock("industrial");if(level>=1)unlock("reborn");if(research.length>=3)unlock("scientist")}
function refreshHeader(){let d=$("#cosDust"),r=$("#cosRate"),p=$("#cosClickPower");if(d)d.textContent=fmt(dust);if(r)r.textContent=fmt(cps())+"/sec";if(p)p.textContent=fmt(clickPower*mult)+" / tap"}
function nav(){return '<div class="cosmic-nav"><button data-tab="empire" class="'+(screen==="empire"?"active":"")+'">✦ EMPIRE</button><button data-tab="research" class="'+(screen==="research"?"active":"")+'">⚗ RESEARCH</button><button data-tab="records" class="'+(screen==="records"?"active":"")+'">🏆 RECORDS</button></div>'}
function render(){
let header='<div class="cosmic-game cosmic-upgraded"><div class="cosmic-top"><div><small>YOUR COSMIC RESERVE</small><strong id="cosDust">'+fmt(dust)+'</strong><span>✦ STARDUST</span></div><div class="cosmic-rate"><small>PASSIVE INCOME</small><b id="cosRate">'+fmt(cps())+'/sec</b><small>CLICK POWER · <span id="cosClickPower">'+fmt(clickPower*mult)+' / tap</span></small><small>STAR SHARDS · '+shards+' ✧</small></div></div><div class="cosmic-orbit"><div class="cosmic-stars"></div><div class="cosmic-planet" id="cosPlanet"><span>✦</span></div><button class="cosmic-core" id="cosClick" aria-label="Collect stardust"><span>✦</span><small>TAP TO COLLECT</small></button><div class="cosmic-level">ASCENSION '+level+' · '+fmt(total)+' LIFETIME EARNED</div></div><div class="cosmic-boost-row"><span>🚀 <b>OVERDRIVE</b> · 2× production for 30 seconds</span><button id="cosOverdrive" '+(Date.now()<boostCooldown?"disabled":"")+'>'+(Date.now()<boostUntil?"ACTIVE":Date.now()<boostCooldown?"COOLING DOWN":"ACTIVATE")+'</button></div>'+nav();
let content="";
if(screen==="empire"){
content='<div class="cosmic-tabs"><span>✦ YOUR FLEET</span><span>BUY MORE TO SCALE PRODUCTION</span></div><div class="cosmic-buy-modes"><span>BUY:</span>'+[1,10,"max"].map((v)=>'<button data-quantity="'+v+'" class="'+(buyMode===v?"selected":"")+'">'+(v===1?"×1":v===10?"×10":"MAX")+'</button>').join("")+'</div><div class="cosmic-shop">'+items.map((it,i)=>{let n=amount(i),price=n?buyCost(i,n):cost(i);return '<article class="cosmic-item '+(owned[i]?"owned":"")+'"><div class="cosmic-item-icon">'+it.icon+'</div><div class="cosmic-item-info"><b>'+it.name+'</b><small>'+it.desc+'</small><em>+'+fmt(it.power*mult)+'/sec · OWNED '+owned[i]+'</em></div><button data-buy="'+i+'" '+(!n||dust<price?"disabled":"")+'><b>'+(n?"BUY ×"+n:"LOCKED")+'</b><small>✦ '+fmt(price)+'</small></button></article>'}).join("")+'</div><div class="cosmic-upgrades"><h3>✧ CAPTAIN UPGRADES</h3><div class="cosmic-upgrade-grid"><button id="cosBoost" '+(dust<Math.floor(60*Math.pow(2.1,clickPower-1))?"disabled":"")+'><b>⚡ Stronger clicks</b><small>Cost ✦ '+fmt(Math.floor(60*Math.pow(2.1,clickPower-1)))+' · +1 base tap</small></button><button id="cosCrit" '+(dust<Math.floor(250*Math.pow(2,crit*10-.4))||crit>=.65?"disabled":"")+'><b>💫 Lucky taps</b><small>Cost ✦ '+fmt(Math.floor(250*Math.pow(2,crit*10-.4)))+' · '+Math.round(crit*100)+'% crit</small></button></div></div>';
}else if(screen==="research"){
content='<div class="cosmic-upgrades"><h3>⚗ PERMANENT RESEARCH · PAY WITH STAR SHARDS</h3><p class="cosmic-subtext">Star Shards are earned from achievements and prestige. Research survives ascension.</p><div class="cosmic-research-grid">'+techs.map(t=>'<article class="cosmic-tech"><div><b>'+t.name+'</b><small>'+t.desc+'</small></div><button data-tech="'+t.id+'" '+(research.includes(t.id)||shards<t.cost?"disabled":"")+'>'+(research.includes(t.id)?"UNLOCKED":"✧ "+t.cost+" SHARDS")+'</button></article>').join("")+'</div></div><div class="cosmic-upgrades"><h3>🌠 ASCENSION</h3><p class="cosmic-subtext">Reset your current empire for permanent Star Shards. Every ascension also adds +25% permanent production.</p><div class="cosmic-prestige"><strong>'+Math.floor(Math.sqrt(Math.max(0,total)/25000))+'</strong><span>SHARDS AVAILABLE AT ASCENSION</span><button id="cosAscend" '+(Math.floor(Math.sqrt(Math.max(0,total)/25000))<1?"disabled":"")+'>ASCEND · RESET EMPIRE</button></div></div>';
}else{
const ach=[["first100","First Light","Earn 100 lifetime Stardust"],["tenk","Cosmic Investor","Earn 10K lifetime Stardust"],["million","Millionaire","Earn 1M lifetime Stardust"],["collector","Fleet Commander","Own 10 generators"],["industrial","Industrial Age","Own 100 generators"],["reborn","A New Beginning","Ascend once"],["scientist","Researcher","Unlock 3 technologies"]];
content='<div class="cosmic-upgrades"><h3>🏆 ACHIEVEMENTS · EACH REWARDS 1 STAR SHARD</h3><div class="cosmic-achievements">'+ach.map(a=>'<div class="cosmic-achievement '+(achievements.includes(a[0])?"done":"")+'"><b>'+(achievements.includes(a[0])?"✓":"◇")+' '+a[1]+'</b><small>'+a[2]+'</small></div>').join("")+'</div></div><div class="cosmic-upgrades"><h3>📅 DAILY MISSION</h3><p class="cosmic-subtext">Tap the cosmic core 100 times today.</p><div class="cosmic-progress"><span style="width:'+Math.min(100,missionProgress)+'%"></span></div><p>'+Math.min(100,missionProgress)+'/100 taps · reward 1 Star Shard</p><button id="cosMission" '+(missionProgress<100||missionClaimed?"disabled":"")+'> '+(missionClaimed?"CLAIMED":"CLAIM DAILY REWARD")+'</button></div><div class="cosmic-footer"><span>BEST EMPIRE · '+fmt(total)+' LIFETIME DUST</span><button id="cosReset">RESET SAVE</button></div>';
}
$("#stage").innerHTML=header+content+'</div>';
$("#cosClick").onclick=()=>{let lucky=Math.random()<crit,got=clickPower*mult*(lucky?5:1);dust+=got;total+=got;missionProgress=Math.min(100,missionProgress+1);tone(lucky?950:560,.07,"sine",.035);let f=document.createElement("i");f.className="cosmic-float";f.textContent="+"+fmt(got)+(lucky?" ✨ CRIT!":" ✦");f.style.left=(35+Math.random()*30)+"%";$("#cosPlanet").appendChild(f);setTimeout(()=>f.remove(),900);$("#cosDust").textContent=fmt(dust);$("#cosRate").textContent=fmt(cps())+"/sec";$("#cosClickPower").textContent=fmt(clickPower*mult)+" / tap";$("#cosShopDummy");if($("#cosBoost"))$("#cosBoost").disabled=dust<Math.floor(60*Math.pow(2.1,clickPower-1));if($("#cosCrit"))$("#cosCrit").disabled=dust<Math.floor(250*Math.pow(2,crit*10-.4))||crit>=.65;let ob=$("#cosOverdrive");if(ob){ob.disabled=Date.now()<boostCooldown;ob.textContent=Date.now()<boostUntil?"ACTIVE":Date.now()<boostCooldown?"COOLING DOWN":"ACTIVATE"}save()};
$("#stage").querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>{screen=b.dataset.tab;render()});
$("#stage").querySelectorAll("[data-quantity]").forEach(b=>b.onclick=()=>{buyMode=b.dataset.quantity==="max"?"max":+b.dataset.quantity;render()});
$("#stage").querySelectorAll("[data-buy]").forEach(b=>b.onclick=()=>{let i=+b.dataset.buy,n=amount(i),price=buyCost(i,n);if(!n||dust<price)return;dust-=price;owned[i]+=n;tone(720,.12,"triangle",.04);achievementCheck();render();save()});
const boost=$("#cosOverdrive");if(boost)boost.onclick=()=>{if(Date.now()<boostCooldown)return;boostUntil=Date.now()+30000;boostCooldown=Date.now()+120000;render();save()};
const up=$("#cosBoost");if(up)up.onclick=()=>{let c=Math.floor(60*Math.pow(2.1,clickPower-1));if(dust>=c){dust-=c;clickPower++;render();save()}};
const cr=$("#cosCrit");if(cr)cr.onclick=()=>{let c=Math.floor(250*Math.pow(2,crit*10-.4));if(dust>=c&&crit<.65){dust-=c;crit=Math.min(.65,crit+.05);render();save()}};
$("#stage").querySelectorAll("[data-tech]").forEach(b=>b.onclick=()=>{let t=techs.find(x=>x.id===b.dataset.tech);if(!t||research.includes(t.id)||shards<t.cost)return;shards-=t.cost;research.push(t.id);t.apply();render();save()});
const ascend=$("#cosAscend");if(ascend)ascend.onclick=()=>{let gain=Math.floor(Math.sqrt(Math.max(0,total)/25000));if(gain<1||!confirm("Ascend for "+gain+" Star Shards? Your current dust, generators and captain upgrades reset. Research and achievements stay."))return;shards+=gain;level++;mult+=.25;dust=0;total=0;clickPower=1;crit=.04;owned=Array(10).fill(0);boostUntil=0;render();save();tone(980,.35,"sine",.06)};
const claim=$("#cosMission");if(claim)claim.onclick=()=>{if(missionProgress>=100&&!missionClaimed){missionClaimed=true;shards++;render();save()}};
const reset=$("#cosReset");if(reset)reset.onclick=()=>{if(confirm("Erase all Cosmic Clicker progress, including Star Shards and research?")){dust=0;total=0;clickPower=1;mult=1;crit=.04;level=0;owned=Array(10).fill(0);shards=0;research=[];achievements=[];missionProgress=0;missionClaimed=false;render();save()}};
}
achievementCheck();render();const gainedOffline=offline;
if(gainedOffline>0){let note=document.createElement("p");note.className="cosmic-subtext";note.textContent="Welcome back! Your empire earned "+fmt(gainedOffline)+" Stardust while you were away.";$("#stage").querySelector(".cosmic-game").prepend(note)}
tick=setInterval(()=>{let gain=cps();dust+=gain;total+=gain;achievementCheck();let d=$("#cosDust"),r=$("#cosRate");if(d)d.textContent=fmt(dust);if(r)r.textContent=fmt(cps())+"/sec";if(screen==="empire")$("#stage").querySelectorAll("[data-buy]").forEach(b=>{let i=+b.dataset.buy,n=amount(i);b.disabled=!n||dust<buyCost(i,n)});save()},1000);
clean=()=>{clearInterval(tick);if(raf)cancelAnimationFrame(raf);save()};
});
}
function breakout(){
menu("NEON BREAKER","Three stages, reinforced bricks, power-ups, combo scoring and three lives. Mouse or A/D to move · SPACE to launch.","START ARCADE",()=>{
const c=canvas(600,380),g=c.getContext("2d");let px=255,bx=300,by=330,vx=3,vy=-3.5,started=false,score=0,lives=3,level=1,bricks=[],drops=[],wide=0,slow=0,raf,alive=true,keys={},last=0;
function make(){bricks=Array.from({length:60},(_,i)=>({x:15+i%10*58,y:42+(i/10|0)*23,hp:level>1&&(i/10|0)%2===0?2:1,row:i/10|0}))}
function move(e){let r=c.getBoundingClientRect();px=(e.clientX-r.left)*600/r.width-(wide>0?60:45)}
function key(e){keys[e.key.toLowerCase()]=e.type==="keydown";if(e.code==="Space"){e.preventDefault();started=true}}window.addEventListener("keydown",key);window.addEventListener("keyup",key);c.addEventListener("mousemove",move);
function reset(){started=false;bx=px+45;by=320;vx=(Math.random()<.5?-1:1)*3;vy=-3.5}
function frame(t){if(!alive)return;let dt=Math.min(.04,(t-last)/1000||.016);last=t;let w=wide>0?120:90;if(keys.a||keys.arrowleft)px-=380*dt;if(keys.d||keys.arrowright)px+=380*dt;px=Math.max(0,Math.min(600-w,px));if(started){bx+=vx*(slow>0?.75:1);by+=vy*(slow>0?.75:1);if(bx<7||bx>593)vx=-vx;if(by<7)vy=Math.abs(vy);if(vy>0&&by>325&&by<343&&bx>px&&bx<px+w){let hit=(bx-(px+w/2))/(w/2);vx=hit*5;vy=-Math.sqrt(Math.max(8,25-vx*vx));tone(600,.04)}for(let b of bricks)if(b.hp>0&&bx>b.x&&bx<b.x+52&&by>b.y&&by<b.y+16){b.hp--;vy=-vy;if(!b.hp){score+=20;if(Math.random()<.14)drops.push({x:b.x+25,y:b.y,type:["wide","slow","life"][Math.random()*3|0]})}break}drops.forEach(d=>{d.y+=120*dt;if(d.y>320&&d.y<350&&d.x>px&&d.x<px+w){d.hit=true;if(d.type==="wide")wide=10;if(d.type==="slow")slow=8;if(d.type==="life")lives=Math.min(5,lives+1)}});drops=drops.filter(d=>!d.hit&&d.y<390);wide=Math.max(0,wide-dt);slow=Math.max(0,slow-dt);if(by>380){lives--;if(lives<=0)alive=false;else reset()}if(bricks.every(b=>b.hp<=0)){level++;if(level>3)alive=false;else{make();reset()}}}
g.fillStyle="#071522";g.fillRect(0,0,600,380);bricks.forEach(b=>{if(b.hp){g.fillStyle=["#51d4e8","#688df1","#a17cf0","#e77eb6","#ed9d69","#e6cf70"][b.row];g.fillRect(b.x,b.y,52,16);if(b.hp===2){g.fillStyle="#fff";g.fillRect(b.x+5,b.y+6,42,3)}}});drops.forEach(d=>{g.fillStyle=d.type==="life"?"#ff8b9b":d.type==="wide"?"#8ce9ff":"#c5a5ff";g.fillRect(d.x-7,d.y-7,14,14)});g.fillStyle="#78dcff";g.fillRect(px,350,w,10);g.fillStyle="#fff";g.beginPath();g.arc(bx,by,7,0,7);g.fill();g.fillStyle="white";g.font="bold 15px sans-serif";g.fillText("SCORE "+score+"   LIVES "+"♥".repeat(lives)+"   LEVEL "+Math.min(3,level)+"/3",14,23);if(!started){g.fillText("PRESS SPACE OR CLICK TO LAUNCH",190,290);c.onclick=()=>started=true}else c.onclick=null;
if(!alive){g.fillStyle="#07111ddd";g.fillRect(0,0,600,380);g.textAlign="center";g.fillStyle(level>3?"#9af4c8":"#ff9aaa");g.font="bold 30px sans-serif";g.fillText(level>3?"ALL SECTORS CLEARED":"GAME OVER",300,180);g.fillStyle="white";g.font="18px sans-serif";g.fillText("FINAL SCORE "+score,300,215);g.textAlign="left";return}raf=requestAnimationFrame(frame)}
make();raf=requestAnimationFrame(frame);clean=()=>{alive=false;cancelAnimationFrame(raf);window.removeEventListener("keydown",key);window.removeEventListener("keyup",key);c.removeEventListener("mousemove",move)};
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
function nextRound(msg){over=true;draw(msg);if(round<3){$("#stage").insertAdjacentHTML("beforeend",'<button id="tttNext">NEXT ROUND</button>');$("#tttNext").onclick=()=>{round++;board=Array(9).fill("");over=false;draw()}}else{$("#stage").insertAdjacentHTML("beforeend",'<p style="color:#bce5f5">'+(wins>losses?"CHAMPION!":wins===losses?"DRAW SERIES":"CPU WINS THE SERIES")+'</p><button id="tttAgain">NEW SERIES</button>');$("#tttAgain").onclick=()=>launch("tictactoe")}}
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
raf=requestAnimationFrame(frame);clean=()=>{alive=false;cancelAnimationFrame(raf);window.removeEventListener("keydown",key);window.removeEventListener("keyup",key)};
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
function frame(t){if(dead)return;let dt=Math.min(.04,(t-last)/1000||0);last=t;spawn+=dt;if(spawn>1.45){spawn=0;let gap=115+Math.random()*65,top=40+Math.random()*180;pipes.push({x:570,top,gap,passed:false,move:Math.random()<.5?1:0,phase:Math.random()*6});if(Math.random()<.7)rings.push({x:590,y:top+gap/2})}bird.v+=17*dt;bird.y+=bird.v*60*dt;pipes.forEach(p=>{p.x-=190*dt;if(p.move)p.top+=Math.sin(t/500+p.phase)*.55;if(!p.passed&&p.x+58<95){p.passed=true;score++;tone(650,.04)}if(95>p.x-8&&95<p.x+66&&(bird.y<p.top||bird.y+22>p.top+p.gap))dead=true});rings.forEach(r=>{r.x-=190*dt;if(Math.hypot(r.x-95,r.y-bird.y)<20){r.hit=true;score+=2;boost=.4}});rings=rings.filter(r=>!r.hit&&r.x>-20);pipes=pipes.filter(p=>p.x>-80);if(bird.y<0||bird.y>360)dead=true;
g.fillStyle="#07192c";g.fillRect(0,0,560,380);for(let i=0;i<45;i++){g.fillStyle="#ffffff55";g.fillRect(i*97%560,(i*53-t*0.02)%360,2,2)}pipes.forEach(p=>{g.fillStyle="#35c9a9";g.fillRect(p.x,0,58,p.top);g.fillRect(p.x,p.top+p.gap,58,380);g.fillStyle="#a5ffe9";g.fillRect(p.x-4,p.top-12,66,12);g.fillRect(p.x-4,p.top+p.gap,66,12)});rings.forEach(r=>{g.strokeStyle="#ffe28a";g.lineWidth=4;g.beginPath();g.arc(r.x,r.y,9,0,7);g.stroke()});g.fillStyle=boost>0?"#fff":"#ffd36a";g.beginPath();g.arc(95,bird.y,12,0,7);g.fill();g.fillStyle="#fff";g.font="bold 17px sans-serif";g.fillText("SCORE "+score+"   BEST MEDAL "+(score>=20?"GOLD":score>=10?"SILVER":"BRONZE"),14,25);
if(dead){g.fillStyle="#07111ddd";g.fillRect(0,0,560,380);g.textAlign="center";g.fillStyle="#ff9aa8";g.font="bold 29px sans-serif";g.fillText("RUN OVER · "+score,280,185);g.fillStyle="white";g.font="16px sans-serif";g.fillText(score>=20?"GOLD MEDAL!":score>=10?"SILVER MEDAL":"KEEP PRACTISING",280,218);g.textAlign="left";return}raf=requestAnimationFrame(frame)}
raf=requestAnimationFrame(frame);clean=()=>{dead=true;cancelAnimationFrame(raf);window.removeEventListener("keydown",key);c.onclick=null};
});
}

function invaders(){
menu("SPACE INVADERS: LAST ORBIT","Five enemy formations, enemy fire, reinforced aliens and two smart bombs. Move ← → / A D · SPACE fires · SHIFT bomb.","DEFEND EARTH",()=>{
const c=canvas(600,380),g=c.getContext("2d");let px=280,shots=[],enemyShots=[],aliens=[],keys={},score=0,lives=3,wave=1,raf,alive=true,last=0,fire=0,bombs=2;
function form(){aliens=Array.from({length:30+wave*5},(_,i)=>({x:35+i%10*55,y:45+(i/10|0)*36,hp:wave>=3&&i%7===0?2:1,alive:true}))}
function key(e){keys[e.key.toLowerCase()]=e.type==="keydown";if(e.code==="Space")e.preventDefault();if(e.key==="Shift"&&e.type==="keydown"&&bombs>0){bombs--;aliens.forEach(a=>{if(a.alive&&a.y>100){a.alive=false;score+=10}})}}
window.addEventListener("keydown",key);window.addEventListener("keyup",key);
function frame(t){if(!alive)return;let dt=Math.min(.04,(t-last)/1000||0);last=t;fire-=dt;if(keys.arrowleft||keys.a)px-=310*dt;if(keys.arrowright||keys.d)px+=310*dt;px=Math.max(5,Math.min(557,px));if(keys[" "]&&fire<=0){shots.push({x:px+18,y:315});fire=.22}
let living=aliens.filter(a=>a.alive);living.forEach(a=>{a.x+=Math.sin(t/850)*(35+wave*5)*dt;a.y+=Math.sin(t/500+a.x)*2*dt;if(a.y>300)alive=false});if(living.length&&Math.random()<dt*(.25+wave*.12)){let a=living[Math.random()*living.length|0];enemyShots.push({x:a.x+13,y:a.y+15})}
shots.forEach(s=>{s.y-=460*dt;for(let a of aliens)if(a.alive&&s.x>a.x-4&&s.x<a.x+28&&s.y>a.y-5&&s.y<a.y+22){s.dead=true;if(--a.hp<=0){a.alive=false;score+=10+wave*2}break}});shots=shots.filter(s=>!s.dead&&s.y>-10);enemyShots.forEach(s=>{s.y+=250*dt;if(s.y>300&&s.y<337&&Math.abs(s.x-px-18)<24){s.dead=true;lives--;if(lives<=0)alive=false}});enemyShots=enemyShots.filter(s=>!s.dead&&s.y<390);
if(!living.length){if(wave===5)alive=false;else{wave++;form();shots=[];enemyShots=[]}}
g.fillStyle="#070e22";g.fillRect(0,0,600,380);for(let i=0;i<45;i++){g.fillStyle="#ffffff55";g.fillRect(i*71%600,i*43%360,2,2)}aliens.forEach(a=>{if(a.alive){g.fillStyle=a.hp>1?"#ffb96e":"#81edb0";g.font="24px sans-serif";g.fillText(a.hp>1?"◆":"▣",a.x,a.y+20)}});g.fillStyle="#74d9ff";g.fillRect(px,325,38,12);g.fillStyle="#ffe28a";shots.forEach(s=>g.fillRect(s.x,s.y,4,12));g.fillStyle="#ff8d9f";enemyShots.forEach(s=>g.fillRect(s.x,s.y,4,10));g.fillStyle="white";g.font="bold 15px sans-serif";g.fillText("SCORE "+score+"   SHIELDS "+"♥".repeat(lives)+"   WAVE "+wave+"/5   BOMBS "+bombs,14,22);
if(!alive){g.fillStyle="#07111ddd";g.fillRect(0,0,600,380);g.textAlign="center";g.fillStyle(lives>0?"#9af4c8":"#ff9aa8");g.font="bold 30px sans-serif";g.fillText(lives>0?"EARTH SAVED!":"BASE OVERRUN",300,180);g.fillStyle="white";g.font="18px sans-serif";g.fillText("SCORE "+score+" · WAVE "+wave,300,215);g.textAlign="left";return}raf=requestAnimationFrame(frame)}
form();raf=requestAnimationFrame(frame);clean=()=>{alive=false;cancelAnimationFrame(raf);window.removeEventListener("keydown",key);window.removeEventListener("keyup",key)};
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
raf=requestAnimationFrame(frame);clean=()=>{dead=true;cancelAnimationFrame(raf);window.removeEventListener("keydown",key);window.removeEventListener("keyup",key);c.removeEventListener("click",jump)};
});
}

function stack(){
menu("PERFECT STACK: SKYLINE","Drop moving platforms, keep as much width as possible and build a tower through three zones. Click or SPACE to drop.","BUILD SKYLINE",()=>{
const c=canvas(560,380),g=c.getContext("2d");let blocks=[{x:190,w:180,y:340}],moving={x:0,w:180,y:310,dir:1,speed:2.5},score=0,combo=0,raf,dead=false,keys={},zone=1;
function drop(){if(dead)return;let p=blocks[blocks.length-1],left=Math.max(p.x,moving.x),right=Math.min(p.x+p.w,moving.x+moving.w),w=right-left;if(w<10){dead=true;return}let perfect=Math.abs(left-p.x)<5&&Math.abs(w-p.w)<8;combo=perfect?combo+1:0;score+=perfect?3+combo:1;blocks.push({x:left,w,y:moving.y});if(blocks.length%8===0){zone++;moving.speed+=.6}moving={x:moving.x<280?0:560-w,w,y:moving.y-34,dir:moving.x<280?1:-1,speed:moving.speed};if(blocks.length>8){blocks.shift();blocks.forEach(b=>b.y+=34);moving.y+=34}}
function key(e){if(e.code==="Space"&&e.type==="keydown"){e.preventDefault();drop()}}window.addEventListener("keydown",key);c.addEventListener("click",drop);
function frame(){g.fillStyle="#0a1828";g.fillRect(0,0,560,380);for(let i=0;i<30;i++){g.fillStyle="#ffffff30";g.fillRect(i*67%560,i*43%300,2,2)}blocks.forEach((b,i)=>{g.fillStyle=["#54c5d8","#6599e8","#9a83db","#e18ab0"][i%4];g.fillRect(b.x,b.y,b.w,34)});if(!dead){moving.x+=moving.dir*moving.speed;if(moving.x<0||moving.x+moving.w>560)moving.dir*=-1;g.fillStyle="#ffe08a";g.fillRect(moving.x,moving.y,moving.w,34)}g.fillStyle="white";g.font="bold 16px sans-serif";g.fillText("FLOORS "+score+"   PERFECT COMBO x"+combo+"   ZONE "+zone,14,23);if(dead){g.fillStyle="#07111ddd";g.fillRect(0,0,560,380);g.textAlign="center";g.fillStyle="#ff9aa8";g.font="bold 30px sans-serif";g.fillText("TOWER TOPPLED",280,180);g.fillStyle="white";g.font="18px sans-serif";g.fillText("FLOORS BUILT "+score,280,215);g.textAlign="left";return}raf=requestAnimationFrame(frame)}
raf=requestAnimationFrame(frame);clean=()=>{dead=true;cancelAnimationFrame(raf);window.removeEventListener("keydown",key);c.removeEventListener("click",drop)};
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
function frame(t){if(!alive)return;let dt=Math.min(.04,(t-last)/1000||0);last=t;spawn+=dt;if(spawn>Math.max(.5,1.4-level*.08)){spawn=0;falling.push({text:words[Math.random()*words.length|0],x:20+Math.random()*350,y:-15,speed:30+level*7})}falling.forEach(w=>w.y+=w.speed*dt);if(falling.some(w=>w.y>285))alive=false;level=1+Math.floor(score/100);g.fillStyle="#091a2b";g.fillRect(0,0,560,330);falling.forEach(w=>{g.fillStyle="#8bdcff";g.font="bold 17px monospace";g.fillText(w.text,w.x,w.y)});g.fillStyle="white";g.font="14px sans-serif";g.fillText("WORDS INCOMING · LEVEL "+level,14,20);$("#tyScore").textContent=score;$("#tyLevel").textContent=level;if(!alive){g.fillStyle="#07111ddd";g.fillRect(0,0,560,330);g.fillStyle="#ff9aa8";g.font="bold 28px sans-serif";g.fillText("WORD STORM OVER",165,160);g.fillStyle="white";g.font="18px sans-serif";g.fillText("FINAL SCORE "+score,210,195);return}raf=requestAnimationFrame(frame)}
let timer=setInterval(()=>{left--;$("#tyTime").textContent=left;if(left<=0)alive=false},1000);raf=requestAnimationFrame(frame);clean=()=>{alive=false;clearInterval(timer);cancelAnimationFrame(raf)};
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
if(enemies.length<6+wave*2&&Math.random()<dt*(.8+wave*.3))enemies.push({x:Math.random()<.5?-10:610,y:60+Math.random()*260,hp:wave>=3?2:1,speed:45+wave*8,tank:Math.random()<.2});enemies.forEach(e=>{let a=Math.atan2(p.y-e.y,p.x-e.x);e.x+=Math.cos(a)*e.speed*dt;e.y+=Math.sin(a)*e.speed*dt;if(Math.hypot(p.x-e.x,p.y-e.y)<22){e.hit=true;p.hp-=e.tank?18:10}});bullets.forEach(b=>{b.x+=b.vx*dt;b.y+=b.vy*dt;enemies.forEach(e=>{if(!e.hit&&Math.hypot(b.x-e.x,b.y-e.y)<18){e.hp--;b.dead=true;if(e.hp<=0){e.hit=true;score+=10}}})});bullets=bullets.filter(b=>!b.dead&&b.x>-10&&b.x<610&&b.y>-10&&b.y<390);enemies=enemies.filter(e=>!e.hit);
if(enemies.length===0){between+=dt;if(between>3){if(wave===5)alive=false;else{wave++;between=0}}}if(p.hp<=0)alive=false;
g.fillStyle="#081b20";g.fillRect(0,0,600,380);for(let i=0;i<24;i++){g.strokeStyle="#ffffff12";g.beginPath();g.moveTo(i*25,0);g.lineTo(i*25,380);g.stroke()}g.fillStyle="#346d66";g.fillRect(270,15,60,35);enemies.forEach(e=>{g.fillStyle=e.tank?"#d39bff":"#ff838e";g.beginPath();g.arc(e.x,e.y,e.tank?15:10,0,7);g.fill()});bullets.forEach(b=>{g.fillStyle="#ffe18b";g.beginPath();g.arc(b.x,b.y,4,0,7);g.fill()});g.save();g.translate(p.x,p.y);g.rotate(Math.atan2(mouse.y-p.y,mouse.x-p.x));g.fillStyle="#79dfff";g.fillRect(-10,-10,24,20);g.fillStyle="#eafaff";g.fillRect(4,-3,19,6);g.restore();g.fillStyle="white";g.font="bold 15px sans-serif";g.fillText("BASE HP "+Math.max(0,p.hp)+"%   SCORE "+score+"   WAVE "+wave+"/5",14,22);
if(!alive){g.fillStyle="#07111ddd";g.fillRect(0,0,600,380);g.textAlign="center";g.fillStyle(p.hp>0?"#9af4c8":"#ff9aa8");g.font="bold 30px sans-serif";g.fillText(p.hp>0?"SECTOR SECURED":"BASE OVERRUN",300,180);g.fillStyle="white";g.font="18px sans-serif";g.fillText("SCORE "+score+" · WAVE "+wave,300,215);g.textAlign="left";return}raf=requestAnimationFrame(frame)}
raf=requestAnimationFrame(frame);clean=()=>{alive=false;cancelAnimationFrame(raf);window.removeEventListener("keydown",kd);window.removeEventListener("keyup",ku);c.removeEventListener("mousemove",aim);c.removeEventListener("click",shoot)};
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
root.innerHTML='<div class="extra-game sg-game" style="width:min(780px,100%);margin:auto"><div class="extra-hud"><span>CURSED CLASH<b id="sgScore">0 — 0</b></span><span>FIGHTER<b id="sgFighter">GOJO</b></span><span>ROUND<b id="sgRound">1 / 3</b></span></div><div class="sg-picks"><button class="extra-action" data-fighter="gojo">PLAY AS GOJO</button><button class="extra-action" data-fighter="sukuna">PLAY AS SUKUNA</button></div><canvas id="sgCanvas" width="760" height="420" aria-label="Sukuna versus Gojo fighting arena"></canvas><div class="sg-status" id="sgStatus">Choose your fighter. Get close, attack, and charge your cursed technique.</div><div class="sg-controls"><button class="extra-action" data-move="left">◀ MOVE</button><button class="extra-action" data-move="right">MOVE ▶</button><button class="extra-action" data-move="jump">JUMP</button><button class="extra-action" data-move="attack">J · ATTACK</button><button class="extra-action" data-move="special">K · SPECIAL</button><button class="extra-action" data-move="dash">SPACE · DASH</button><button class="extra-action" data-move="rematch">REMATCH</button></div><p class="sg-help">Keyboard: A/D or ←/→ move · W/↑ jump · J attack · K special · Space dash. Build cursed energy by landing hits.</p></div>';
const c=$("#sgCanvas"),g=c.getContext("2d"),status=$("#sgStatus"),fighter=$("#sgFighter"),roundEl=$("#sgRound"),score=$("#sgScore");
let choice="gojo",player,enemy,keys={},raf,last=0,alive=true,started=false,over=false,round=1,pWins=0,eWins=0,shake=0,particles=[],roundTimer=null,attackCooldown=0,specialCooldown=0,dashCooldown=0,jumpLock=false;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function makeFighter(x,kind){return{x,y:310,vx:0,vy:0,hp:100,energy:0,kind,face:kind==="gojo"?1:-1,attack:0,hitFlash:0,dash:0,jump:0,stun:0,aiWait:.6,anim:0}}
function resetRound(){player=makeFighter(190,choice);enemy=makeFighter(570,choice==="gojo"?"sukuna":"gojo");player.face=1;enemy.face=-1;over=false;started=true;particles=[];attackCooldown=0;specialCooldown=0;dashCooldown=0;status.textContent="FIGHT! Close the distance and land hits to charge your special."}
function select(v){choice=v;fighter.textContent=v.toUpperCase();round=1;pWins=0;eWins=0;score.textContent="0 — 0";roundEl.textContent="1 / 3";resetRound()}
function burst(x,y,color,n=12){for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,sp=70+Math.random()*240;particles.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,life:.35+Math.random()*.35,max:.7,color,r:2+Math.random()*4})}}
function damage(target,amount){target.hp=Math.max(0,target.hp-amount);target.hitFlash=.2;target.stun=.16;burst(target.x,target.y-65,target.kind==="gojo"?"#7eeaff":"#ff4c70",16);shake=7;tone(target.kind==="gojo"?260:150,.09,"sawtooth")}
function attack(){if(!started||over||attackCooldown>0)return;attackCooldown=.38;player.attack=.25;player.face=player.x<enemy.x?1:-1;const d=Math.abs(player.x-enemy.x);if(d<126){damage(enemy,11);player.energy=clamp(player.energy+24,0,100);status.textContent="DIRECT HIT! Cursed energy +24."}else{burst(player.x+player.face*42,player.y-70,"#c6f4ff",5);status.textContent="Too far away — move closer to land a hit."}}
function special(){if(!started||over||specialCooldown>0)return;if(player.energy<100){status.textContent="Not enough cursed energy. Land more attacks to charge it.";return}specialCooldown=3.8;player.energy=0;player.attack=.5;const d=Math.abs(player.x-enemy.x);if(d<285){damage(enemy,34);status.textContent=choice==="gojo"?"HOLLOW PURPLE! A devastating cursed blast!":"DISMANTLE! A crushing cursed slash!"}else{status.textContent="SPECIAL FIRED — but the opponent was out of range!";burst(player.x+player.face*100,player.y-80,choice==="gojo"?"#79eaff":"#ff5276",25)}}
function dash(){if(!started||over||dashCooldown>0)return;dashCooldown=1.05;player.dash=.22;player.vx=player.face*620;burst(player.x,player.y-40,choice==="gojo"?"#72dfff":"#ff5379",8)}
function jump(){if(!started||over||player.y<309)return;player.vy=-520;player.jump=1; tone(520,.07)}
function doMove(m){if(m==="left")player.x=clamp(player.x-54,65,695);if(m==="right")player.x=clamp(player.x+54,65,695);if(m==="jump")jump();if(m==="attack")attack();if(m==="special")special();if(m==="dash")dash();if(m==="rematch"){round=1;pWins=0;eWins=0;score.textContent="0 — 0";roundEl.textContent="1 / 3";resetRound()}}
function down(e){const k=e.key.toLowerCase();keys[k]=true;if(["arrowleft","arrowright","arrowup"," "].includes(k))e.preventDefault();if(k==="j")attack();if(k==="k")special();if(k===" ")dash();if(k==="w"||k==="arrowup")jump()}
function up(e){const k=e.key.toLowerCase();keys[k]=false}
function click(e){const b=e.target.closest("[data-fighter],[data-move]");if(!b)return;if(b.dataset.fighter){select(b.dataset.fighter);return}doMove(b.dataset.move)}
root.addEventListener("click",click);window.addEventListener("keydown",down);window.addEventListener("keyup",up);
function finishRound(){if(over)return;over=true;if(enemy.hp<=0)pWins++;else eWins++;score.textContent=pWins+" — "+eWins;if(pWins>=2||eWins>=2){started=false;status.textContent=pWins>=2?"VICTORY! You won the cursed clash. Press rematch to fight again.":"DEFEAT! Sukuna/Gojo wins this clash. Press rematch to try again.";return}status.textContent=enemy.hp<=0?"ROUND WON! Next round incoming...":"ROUND LOST! Next round incoming...";round++;roundEl.textContent=round+" / 3";roundTimer=setTimeout(()=>{if(alive&&active==="sukunagojo"&&pWins<2&&eWins<2)resetRound()},1150)}
function drawFighter(o,isPlayer,t){const gojo=o.kind==="gojo",base=gojo?"#d8efff":"#8d203f",dark=gojo?"#25395d":"#351321",glow=gojo?"#67dfff":"#ff3e68",facing=o.face;const bob=Math.sin(t*7+ (isPlayer?0:1))*2,ground=o.y;g.save();g.translate(o.x,ground+bob);g.scale(facing,1);g.globalAlpha=o.hitFlash>0?.58:1;g.shadowColor=glow;g.shadowBlur=15;
 // legs and shoes
 g.strokeStyle=dark;g.lineWidth=13;g.lineCap="round";g.beginPath();g.moveTo(-10,-31);g.lineTo(-15,-5);g.moveTo(10,-31);g.lineTo(17,-5);g.stroke();g.fillStyle=gojo?"#e9f4ff":"#5a1830";g.fillRect(-28,-7,23,9);g.fillRect(7,-7,25,9);
 // jacket / torso
 g.fillStyle=base;g.beginPath();g.moveTo(-22,-104);g.quadraticCurveTo(-31,-83,-24,-34);g.quadraticCurveTo(0,-24,24,-34);g.quadraticCurveTo(31,-83,22,-104);g.closePath();g.fill();g.fillStyle=dark;g.beginPath();g.moveTo(-9,-101);g.lineTo(0,-65);g.lineTo(11,-101);g.fill();g.fillStyle=gojo?"#fff":"#d8a4a8";g.fillRect(-19,-91,38,5);
 // arms, animated punch
 const swing=o.attack>0?Math.sin((o.attack/.25)*Math.PI)*26:0;g.strokeStyle=base;g.lineWidth=13;g.beginPath();g.moveTo(-19,-94);g.lineTo(-31,-66);g.moveTo(18,-94);g.lineTo(32+swing,-73);g.stroke();g.fillStyle=gojo?"#f2d8ca":"#f0cbb8";g.beginPath();g.arc(32+swing,-72,8,0,Math.PI*2);g.fill();
 // face
 g.fillStyle="#f1cbb9";g.beginPath();g.ellipse(0,-119,19,23,0,0,Math.PI*2);g.fill();g.fillStyle=gojo?"#101a32":"#6c1a34";g.fillRect(-21,-143,42,13);g.beginPath();g.moveTo(-20,-136);g.lineTo(-15,-151);g.lineTo(-3,-145);g.lineTo(6,-154);g.lineTo(19,-139);g.lineTo(17,-128);g.lineTo(-18,-128);g.fill();
 if(gojo){g.fillStyle="#8ceaff";g.fillRect(-15,-120,30,7);g.strokeStyle="#d8fbff";g.lineWidth=2;g.strokeRect(-15,-120,30,7)}else{g.strokeStyle="#6a102c";g.lineWidth=2;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-17,-127+i*8);g.lineTo(17,-127+i*8);g.stroke()}g.fillStyle="#fff";g.fillRect(-12,-118,5,3);g.fillRect(7,-118,5,3)}
 // hair spikes
 g.fillStyle=gojo?"#e8f4ff":"#28121c";for(let i=0;i<5;i++){g.beginPath();g.moveTo(-18+i*8,-140);g.lineTo(-15+i*8,-158-(i%2)*6);g.lineTo(-7+i*8,-140);g.fill()}
 if(!gojo){g.strokeStyle="#38101f";g.lineWidth=3;g.beginPath();g.moveTo(-17,-104);g.lineTo(17,-104);g.moveTo(-16,-98);g.lineTo(16,-98);g.stroke()}
 g.restore();
 // special energy halo
 if(o.attack>0||o.dash>0){g.save();g.globalAlpha=.35+Math.random()*.25;g.strokeStyle=glow;g.lineWidth=5;g.beginPath();g.arc(o.x,o.y-70,48+Math.random()*8,0,Math.PI*2);g.stroke();g.restore()}
}
function background(t){const sky=g.createLinearGradient(0,0,0,420);sky.addColorStop(0,"#14102c");sky.addColorStop(.7,"#302046");sky.addColorStop(1,"#101a2b");g.fillStyle=sky;g.fillRect(0,0,760,420);g.fillStyle="#201832";g.fillRect(0,302,760,118);g.strokeStyle="#6c527c";g.lineWidth=3;g.beginPath();g.moveTo(0,302);g.lineTo(760,302);g.stroke();for(let i=0;i<9;i++){let x=i*95;g.fillStyle=i%2?"#211b39":"#2b1d3d";g.fillRect(x,135,12,167);g.fillRect(x+48,190,8,112)}g.strokeStyle="#57446a";g.lineWidth=2;g.strokeRect(20,30,720,272);g.fillStyle="#ffffff0b";g.beginPath();g.arc(380,190,125,0,Math.PI*2);g.fill();g.strokeStyle="#a18bbd33";g.beginPath();g.arc(380,190,125,0,Math.PI*2);g.stroke();for(let i=0;i<18;i++){let x=(i*83+t*.008)%760,y=35+(i*47)%220;g.fillStyle="#d9c8ff55";g.fillRect(x,y,2,2)}}
function frame(t){if(!alive)return;const dt=Math.min(.035,(t-last)/1000||0);last=t;const now=t/1000;if(started&&!over){attackCooldown=Math.max(0,attackCooldown-dt);specialCooldown=Math.max(0,specialCooldown-dt);dashCooldown=Math.max(0,dashCooldown-dt);player.attack=Math.max(0,player.attack-dt);enemy.attack=Math.max(0,enemy.attack-dt);player.hitFlash=Math.max(0,player.hitFlash-dt);enemy.hitFlash=Math.max(0,enemy.hitFlash-dt);
 if(keys.a||keys.arrowleft){player.vx=-260;player.face=-1}else if(keys.d||keys.arrowright){player.vx=260;player.face=1}else if(player.dash<=0)player.vx*=Math.pow(.001,dt);
 if(player.dash>0)player.dash=Math.max(0,player.dash-dt);player.x=clamp(player.x+player.vx*dt,65,695);player.y+=player.vy*dt;player.vy+=1450*dt;if(player.y>310){player.y=310;player.vy=0}
 enemy.face=enemy.x>player.x?-1:1;const dist=Math.abs(enemy.x-player.x);if(dist>90){enemy.x+=enemy.face*125*dt}else if(enemy.aiWait<=0){enemy.aiWait=.85+Math.random()*.5;enemy.attack=.25;damage(player,Math.random()<.25?15:9);enemy.energy=clamp(enemy.energy+17,0,100);if(enemy.energy>=100){enemy.energy=0;damage(player,23);status.textContent="Opponent unleashed a cursed technique!"}}else enemy.aiWait-=dt;enemy.x=clamp(enemy.x,65,695);
 if(enemy.hp<=0||player.hp<=0)finishRound();
}
particles.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.96;p.vy+=180*dt;p.life-=dt});particles=particles.filter(p=>p.life>0);
g.save();if(shake>0){g.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);shake=Math.max(0,shake-dt*28)}background(now);drawFighter(player,true,now);drawFighter(enemy,false,now);particles.forEach(p=>{g.globalAlpha=Math.max(0,p.life/p.max);g.fillStyle=p.color;g.beginPath();g.arc(p.x,p.y,p.r,0,Math.PI*2);g.fill()});g.globalAlpha=1;g.restore();
g.fillStyle="#160f2a";g.fillRect(22,18,270,18);g.fillRect(468,18,270,18);g.fillStyle="#67dfff";g.fillRect(22,18,270*player.hp/100,18);g.fillStyle="#ff557b";g.fillRect(468,18,270*enemy.hp/100,18);g.strokeStyle="#ffffff77";g.strokeRect(22,18,270,18);g.strokeRect(468,18,270,18);g.fillStyle="#fff";g.font="bold 12px sans-serif";g.fillText(choice.toUpperCase()+" · YOU",22,53);g.textAlign="right";g.fillText(enemy.kind.toUpperCase()+" · CPU",738,53);g.textAlign="left";g.fillStyle="#28334b";g.fillRect(22,60,180,7);g.fillRect(558,60,180,7);g.fillStyle="#a4eaff";g.fillRect(22,60,180*player.energy/100,7);g.fillStyle="#ff8ba4";g.fillRect(558,60,180*enemy.energy/100,7);g.fillStyle="#d9c6ed";g.font="10px sans-serif";g.fillText("CURSED ENERGY",22,81);g.fillText("SPECIAL READY",22,94);g.fillText("ARENA WALL",22,292);g.fillText("ARENA WALL",675,292);
if(!started){g.fillStyle="#090817aa";g.fillRect(0,125,760,155);g.fillStyle="#fff";g.textAlign="center";g.font="bold 32px sans-serif";g.fillText(pWins>=2?"YOU WIN THE CLASH":eWins>=2?"YOU LOST THE CLASH":"CHOOSE YOUR FIGHTER",380,194);g.font="14px sans-serif";g.fillStyle="#d7c8ec";g.fillText("Press REMATCH to start another best-of-three fight",380,224);g.textAlign="left"}
raf=requestAnimationFrame(frame)}
resetRound();fighter.textContent=choice.toUpperCase();raf=requestAnimationFrame(frame);
clean=()=>{alive=false;cancelAnimationFrame(raf);clearTimeout(roundTimer);window.removeEventListener("keydown",down);window.removeEventListener("keyup",up);root.removeEventListener("click",click);keys={}};
}


function verity(){
const root=$("#stage"),key="sigeon-verity-save-v1";
const forms=["VERITY EGG","BABY VERITY","SUNNY VERITY","BOUNCY VERITY","SPEED VERITY","WARRIOR VERITY","NINJA VERITY","FLAME VERITY","STORM VERITY","SHADOW VERITY","CRYSTAL VERITY","GOLDEN VERITY","GALAXY VERITY","VOID VERITY","ROYAL VERITY","ULTIMATE VERITY"];
let data={power:0,evolution:0,wins:0,stage:1,auto:0,rebirths:0,enemyHp:35};
try{data={...data,...JSON.parse(localStorage.getItem(key)||"{}")}}catch(e){}
const multiplier=()=>1+data.rebirths*.5,form=()=>Math.min(15,Math.floor(data.evolution/25)),enemyMax=()=>Math.round(35*Math.pow(1.34,data.stage-1)*(data.stage%5===0?2.3:1));
if(!data.enemyHp||data.enemyHp<=0)data.enemyHp=enemyMax();
root.innerHTML='<div class="extra-game verity-game" style="width:min(760px,100%);margin:auto;color:#fff"><div class="verity-wrap"><div class="extra-hud"><span>VERITY EVOLUTION<b id="vFormHud">FORM 1 / 16</b></span><span>WORLD<b id="vWorld">SUNLIT FIELD</b></span><span>REBIRTHS<b id="vRebirth">0</b></span></div><div class="verity-stats"><div class="verity-stat">POWER<b id="vPower">0</b></div><div class="verity-stat">EVOLUTION<b id="vEvo">0</b></div><div class="verity-stat">WINS<b id="vWins">0</b></div><div class="verity-stat">STAGE<b id="vStage">1 / 40</b></div></div><div class="verity-showcase"><div class="verity-form" id="vForm">VERITY EGG</div><canvas id="vCanvas" width="520" height="250" aria-label="Your evolving yellow Verity creature"></canvas><button class="verity-train" id="vOrb">TRAIN VERITY · +1 POWER</button><div class="verity-bar" style="width:min(420px,95%)"><i id="vFormBar" style="width:0%"></i></div><div class="verity-foot" id="vNext">Next evolution in 25 evolution points</div></div><div class="verity-grid"><section class="verity-panel"><h3>⚔️ STAGE CHALLENGE</h3><b id="vEnemyName">FIELD TRAINING DUMMY</b><p id="vEnemyText">Defeat enemies to unlock the next stage. Bosses appear every 5 stages.</p><div class="verity-bar"><i id="vEnemyBar" style="width:100%"></i></div><p id="vEnemyHp">35 / 35 HP</p><button data-action="fight">ATTACK ENEMY</button></section><section class="verity-panel"><h3>⚡ TRAINING UPGRADES</h3><p id="vUpgradeText">Hire a trainer to generate power automatically.</p><button data-action="trainer">BUY TRAINER · 50 POWER</button><button data-action="boost">POWER BOOST · 125 POWER</button><button data-action="rebirth">REBIRTH · STAGE 20</button></section></div><div class="verity-foot">16 illustrated forms · 4 worlds · 40 stages · progress saves automatically in this browser.</div></div></div>';
const $v=id=>root.querySelector("#"+id),canvasEl=$v("vCanvas"),ctx=canvasEl.getContext("2d");
let lastForm=-1,pop=0,flash=0;
function save(){localStorage.setItem(key,JSON.stringify(data))}
function drawCreature(){
 const f=form(),t=performance.now()/1000,scale=1+Math.min(.18,f*.012),bob=Math.sin(t*2.7)*3;ctx.clearRect(0,0,520,250);
 const bg=ctx.createRadialGradient(260,105,15,260,125,210);bg.addColorStop(0,"#5d542b");bg.addColorStop(1,"#172638");ctx.fillStyle=bg;ctx.fillRect(0,0,520,250);
 for(let i=0;i<22;i++){let x=(i*83)%520,y=(i*47)%245;ctx.fillStyle="#ffeaa044";ctx.fillRect(x,y,2,2)}
 const x=260,y=142+bob,colors=["#ffe46a","#ffdf4f","#ffd94a","#ffc93a","#ffd44e","#f8bd34","#f4b52f","#f3a72d","#e9aa31","#d8b64a","#e9c85d","#f4c443","#d7a8ff","#a9d8ed","#f3d37a","#fff0a0"];
 const body=colors[f],r=(f<2?48:f<6?54:f<10?59:64)*scale;
 // evolved accessories behind the body
 if(f>=4){ctx.strokeStyle=f>=12?"#cba5ff":"#f8e6a3";ctx.lineWidth=7;ctx.beginPath();ctx.ellipse(x,y+5,r+17,r*.65,Math.sin(t)*.12,0,Math.PI*2);ctx.stroke()}
 if(f>=8){for(let i=0;i<2;i++){let side=i?1:-1;ctx.fillStyle=f>=12?"#9b83d8":"#ff944b";ctx.beginPath();ctx.moveTo(x+side*35,y-30);ctx.quadraticCurveTo(x+side*105,y-105,x+side*120,y-28);ctx.quadraticCurveTo(x+side*73,y-5,x+side*35,y+4);ctx.fill();ctx.strokeStyle="#fff4c4";ctx.lineWidth=3;ctx.stroke()}}
 // body
 const grad=ctx.createRadialGradient(x-20,y-25,5,x,y,r*1.25);grad.addColorStop(0,"#fff8bd");grad.addColorStop(.35,body);grad.addColorStop(1,f>=12?"#7253a6":"#a65e18");ctx.fillStyle=grad;ctx.shadowColor=f>=12?"#b89aff":"#ffd34d";ctx.shadowBlur=24;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;ctx.strokeStyle="#fff1a0";ctx.lineWidth=3;ctx.stroke();
 // arms and feet
 ctx.strokeStyle=f>=5?"#b67b22":"#e7aa31";ctx.lineWidth=10;ctx.lineCap="round";ctx.beginPath();ctx.moveTo(x-r+8,y+18);ctx.lineTo(x-r-17,y+35+Math.sin(t*4)*3);ctx.moveTo(x+r-8,y+18);ctx.lineTo(x+r+17,y+35-Math.sin(t*4)*3);ctx.stroke();ctx.fillStyle="#9b5b20";ctx.beginPath();ctx.ellipse(x-22,y+r-1,15,7,-.15,0,Math.PI*2);ctx.ellipse(x+22,y+r-1,15,7,.15,0,Math.PI*2);ctx.fill();
 // unique face per evolution
 const eyeY=y-7,eyeGap=f>=10?17:14;ctx.fillStyle="#382b24";ctx.beginPath();ctx.ellipse(x-eyeGap,eyeY,5+(f>=6?1:0),8,0,0,Math.PI*2);ctx.ellipse(x+eyeGap,eyeY,5+(f>=6?1:0),8,0,0,Math.PI*2);ctx.fill();ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(x-eyeGap-1,eyeY-3,2,0,Math.PI*2);ctx.arc(x+eyeGap-1,eyeY-3,2,0,Math.PI*2);ctx.fill();
 ctx.strokeStyle="#75421c";ctx.lineWidth=3;ctx.beginPath();if(f>=7){ctx.moveTo(x-9,y+15);ctx.lineTo(x-3,y+19);ctx.lineTo(x+4,y+19);ctx.lineTo(x+10,y+14)}else ctx.arc(x,y+8,10,.2,Math.PI-.2);ctx.stroke();
 if(f>=5){ctx.strokeStyle="#773c29";ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x-27,y-25);ctx.lineTo(x-12,y-21);ctx.moveTo(x+12,y-21);ctx.lineTo(x+27,y-25);ctx.stroke()}
 // horns / crown / flame / halo evolve in silhouette
 if(f>=3){ctx.fillStyle=f>=13?"#f6e5ff":"#f4f0d7";for(let side of [-1,1]){ctx.beginPath();ctx.moveTo(x+side*25,y-r+13);ctx.quadraticCurveTo(x+side*42,y-r-25,x+side*37,y-r-44);ctx.quadraticCurveTo(x+side*15,y-r-26,x+side*25,y-r+13);ctx.fill()}}
 if(f>=6){ctx.fillStyle=f>=12?"#c9a6ff":"#ff8242";ctx.beginPath();ctx.moveTo(x-r*.55,y-r*.7);ctx.lineTo(x-r*.8,y-r-28);ctx.lineTo(x-r*.22,y-r*.75);ctx.lineTo(x,y-r-39);ctx.lineTo(x+r*.22,y-r*.75);ctx.lineTo(x+r*.8,y-r-28);ctx.lineTo(x+r*.55,y-r*.7);ctx.fill()}
 if(f>=10){ctx.strokeStyle=f>=12?"#e0c2ff":"#fff0a3";ctx.lineWidth=5;ctx.beginPath();ctx.ellipse(x,y-r-28,r*.55,13,0,0,Math.PI*2);ctx.stroke()}
 if(f>=14){ctx.fillStyle="#fff2b0";ctx.beginPath();ctx.moveTo(x-25,y-r-37);ctx.lineTo(x-15,y-r-65);ctx.lineTo(x,y-r-45);ctx.lineTo(x+15,y-r-65);ctx.lineTo(x+25,y-r-37);ctx.closePath();ctx.fill()}
 if(flash>0){ctx.strokeStyle="#fff";ctx.lineWidth=5;ctx.beginPath();ctx.arc(x,y,r+12+Math.sin(t*24)*4,0,Math.PI*2);ctx.stroke();flash=Math.max(0,flash-.025)}
 if(pop>0){ctx.globalAlpha=pop;ctx.fillStyle="#fff3a0";ctx.font="bold 15px sans-serif";ctx.textAlign="center";ctx.fillText("EVOLVED!",260,28);ctx.globalAlpha=1;pop=Math.max(0,pop-.025)}
}
function update(){const fi=form(),max=enemyMax(),pct=Math.max(0,data.enemyHp/max*100),world=data.stage<=10?"SUNLIT FIELD":data.stage<=20?"NINJA DOJO":data.stage<=30?"SHADOW TEMPLE":"VERITY THRONE";$v("vPower").textContent=Math.floor(data.power).toLocaleString();$v("vEvo").textContent=Math.floor(data.evolution).toLocaleString();$v("vWins").textContent=data.wins.toLocaleString();$v("vStage").textContent=data.stage+" / 40";$v("vFormHud").textContent="FORM "+(fi+1)+" / 16";$v("vWorld").textContent=world;$v("vRebirth").textContent=data.rebirths;$v("vForm").textContent=forms[fi];$v("vFormBar").style.width=(data.evolution%25/25*100)+"%";$v("vNext").textContent=(25-data.evolution%25).toFixed(0)+" evolution points to next form · +1 per second";$v("vEnemyName").textContent=data.stage%5===0?"BOSS · "+["NINJA LORD","WRAITH KING","ONI WARLORD","VERITY CLONE"][Math.floor((data.stage-1)/10)%4]:"STAGE "+data.stage+" ENEMY";$v("vEnemyText").textContent="Your Verity power boosts every attack. Clear all 40 stages to reach the throne.";$v("vEnemyBar").style.width=pct+"%";$v("vEnemyHp").textContent=Math.ceil(data.enemyHp)+" / "+max+" HP";$v("vUpgradeText").textContent="Trainers: "+data.auto+" · each generates "+data.auto+" power per second. Multiplier ×"+multiplier().toFixed(1);const t=50+data.auto*35,b=125+data.auto*65;root.querySelector('[data-action="trainer"]').textContent="BUY TRAINER · "+t+" POWER";root.querySelector('[data-action="trainer"]').disabled=data.power<t;root.querySelector('[data-action="boost"]').textContent="POWER BOOST · "+b+" POWER";root.querySelector('[data-action="boost"]').disabled=data.power<b;root.querySelector('[data-action="rebirth"]').disabled=data.stage<20;if(fi!==lastForm){lastForm=fi;pop=1;flash=.7}drawCreature();save()}
function fight(){const dmg=Math.max(1,Math.floor(data.power*multiplier()*.35)+Math.max(1,Math.floor((data.evolution+1)/8)));data.enemyHp-=dmg;if(data.enemyHp<=0){data.wins++;data.power+=Math.round((20+data.stage*7)*multiplier());data.evolution+=12;if(data.stage<40)data.stage++;data.enemyHp=enemyMax();$v("vEnemyText").textContent="STAGE CLEARED! +1 WIN · POWER REWARD"}else $v("vEnemyText").textContent="VERITY HIT FOR "+dmg+" DAMAGE!";update()}
function click(e){if(e.target.id==="vOrb"){data.power+=multiplier();data.evolution+=.15;update();tone(620,.045,"triangle",.03);return}const b=e.target.closest("[data-action]");if(!b)return;const a=b.dataset.action;if(a==="fight")fight();if(a==="trainer"){const cost=50+data.auto*35;if(data.power>=cost){data.power-=cost;data.auto++}}if(a==="boost"){const cost=125+data.auto*65;if(data.power>=cost){data.power-=cost;data.power+=Math.floor(35*multiplier());data.evolution+=10}}if(a==="rebirth"&&data.stage>=20){data.rebirths++;data.power=0;data.evolution=0;data.stage=1;data.enemyHp=enemyMax();data.auto=0;$v("vEnemyText").textContent="REBIRTH COMPLETE · PERMANENT POWER MULTIPLIER INCREASED"}update()}
root.addEventListener("click",click);const timer=setInterval(()=>{data.evolution+=1;data.power+=data.auto*multiplier();update()},1000);update();let animation=0;function loop(){if(!root.isConnected||!root.querySelector("#vCanvas"))return;drawCreature();animation=requestAnimationFrame(loop)}animation=requestAnimationFrame(loop);
clean=()=>{clearInterval(timer);cancelAnimationFrame(animation);root.removeEventListener("click",click);save()};
}

