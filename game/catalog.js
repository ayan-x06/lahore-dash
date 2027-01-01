// Lahore Dash cosmetics. A single set of materials drives the menu, the store and the runner.
const runners=[
 // Name, title, head, jacket, fabric, piping, hair, skin, crest, detail, price
 ['Abdullah','Old City original','quiff','057a5b','fffaf0','ffc04b','342032','db874e','☪','classic',0],
 ['Meher','Basant kite flyer','tail','ac2053','ffa929','ffe178','341f2d','cd7841','◆','kite',0],
 ['Hamza','Gully cricket captain','cap','006735','9ac532','f9ffbf','231b2a','ad602e','07','jersey',0],
 ['Zara','Ravi roller','phones','5535bb','36c6c3','ff79b8','252139','e39a67','♫','music',60],
 ['Bilal','Truck artist','turban','b62822','fae5bd','ffb91a','34212a','bd7037','✿','moustache',80],
 ['Ayesha','Liberty sprinter','hijab','225da3','d9f3ff','29d2eb','192335','b9673c','12','racer',95],
 ['Faraz','Karakoram climber','pakol','5a3b2b','e8cca1','ec6a39','291f20','e1a368','▲','pack',110],
 ['Noor','Mall Road photographer','bob','1c3843','e99236','ffd876','4e2724','d5874a','◉','glasses',125],
 ['Saad','Railway engineer','hardhat','ec7220','284869','fff574','252131','aa6138','Ⅱ','safety',140],
 ['Hira','Multan potter','braid','047c9d','f6eee5','163778','231b2a','ce7943','✽','ceramic',155],
 ['Junaid','Makran surfer','curls','118988','fa8757','fcf4ac','281827','9c5129','≋','shades',175],
 ['Inaya','Northern trail runner','beanie','803976','f5b3bb','ffd79d','221931','db9049','❄','puffer',190],
 ['Raza','Anarkali chai master','chef','f3e5cd','ad2b1d','7c3624','4f2823','bd6834','☕','chef',210],
 ['Sana','Courtyard skater','buns','e04b82','252241','eed05c','322034','99512f','★','stars',230],
 ['Taimur','Desert rally driver','helmet','de4e26','211d32','fbe2c4','201e24','d07c40','01','race',250],
 ['Mahnoor','Peacock dancer','veil','0c8170','17699f','ffcc43','271d30','c4784a','❖','jewel',275],
 ['Shayan','Fort gate rider','safa','853855','eee0bc','eebb49','322320','af6031','♞','beard',295],
 ['Dua','Night courier','visor','41378d','182034','00efea','573650','e4965a','ϟ','courier',320],
 ['Kashif','Wagah dhol player','plume','f6b023','ad2033','fff2cf','1e1d24','ab6035','✺','drum',350],
 ['Amal','Hunza explorer','feather','a02640','18293b','32c9b5','311d20','d69664','✧','explorer',380],
 ['Faisal','Shaheen pilot','pilot','243e42','617451','e2c773','261a22','c57541','✈','aviator',420]
].map(([name,title,head,coat,cloth,accent,hair,skin,mark,kind,cost],i)=>({i,name,title,head,coat:'#'+coat,cloth:'#'+cloth,accent:'#'+accent,hair:'#'+hair,skin:'#'+skin,mark,kind,cost}))
const profiles=['Street','Cruiser','Pintail','Freestyle','Carver','Old school']
const boards=[
 ['Truck Art','12253c','ffc031','e44227','15baa1',0],
 ['Green Star','064833','ffffff','18b881','ffbf34',3],
 ['Basant','452076','ffce27','f23864','18dad3',1],
 ['Ravi Wave','133f82','2ddce3','fcf4c3','0489cc',2],
 ['K2 Summit','153449','ebfaff','65b9d6','f69549',4],
 ['Ajrak','64171e','ffdfac','19294f','cb462d',5],
 ['Mango Rush','226646','ffd447','fa721a','cde642',1],
 ['Minar','251c45','fdd071','ed6333','9c3663',2],
 ['Peacock','093f4f','35d597','d2df46','1656be',4],
 ['Chai Break','743c32','ffd096','fa6e39','f4e5ca',5],
 ['Yorker','126246','fff1cd','d22f42','a2d479',0],
 ['Badshahi','523042','fcd99e','d26b44','efad58',3],
 ['Neon Rickshaw','1b1943','31ffac','f33283','ffd624',1],
 ['Blue Pottery','fffae4','1262ac','102565','3ec8d1',0],
 ['Thar Sunset','8e2642','ffc83f','fb6d36','462037',2],
 ['Snow Leopard','deeff1','2a3949','72919d','ffbf3e',5],
 ['Indus Dolphin','183e71','3bd9dc','d2f6df','3787bd',2],
 ['Phulkari','a72550','ffbf28','ff713a','fff8d6',3],
 ['Rail Express','104037','ffcc42','da4335','f2efd9',5],
 ['Salt Range','4f235d','ffb2c0','da5d88','fee0cb',4],
 ['Peshawar','30232b','e1a650','7d3e2a','f5c888',1],
 ['Shaheen','142237','ffd066','de5738','fbf7dd',2],
 ['Lime Fizz','172f2a','bce73c','ffb329','09b199',0],
 ['Monsoon','15244c','ffe145','953ada','75efff',4],
 ['Karachi Port','075b78','fff2bd','ee4e36','19c3bb',3],
 ['Makran Flame','211c28','fece3f','ed3826','fe741e',5],
 ['Lotus','222354','fb61ae','7a57d7','ffde96',1],
 ['Night Racer','121b32','2cfcfb','ff3469','eef8ff',0],
 ['Shalimar','154535','c9de8c','f78383','fdf3ce',3],
 ['Lunar Orbit','292342','ffefd7','bc75e9','5c99f1',4],
 ['Lahore Gold','1f141e','ffcb4e','9d5527','fff6ba',2]
].map(([name,bg,a,b,c,profile],i)=>({i,name,bg:'#'+bg,a:'#'+a,b:'#'+b,c:'#'+c,profile,title:profiles[profile]+' deck',cost:i<3?0:40+10*(i-3)}))
const colorInt=s=>parseInt(s.slice(1),16)
function shade(s,amount){
 let n=colorInt(s)
 return '#'+[n>>16,n>>8&255,n&255].map(v=>Math.max(0,Math.min(255,Math.round(v*amount))).toString(16).padStart(2,'0')).join('')
}
function capTint(r){
 return ['pakol','feather','chef'].includes(r.head)?'#f4e5c3':['safa','plume','hardhat','beanie','pilot','visor'].includes(r.head)?r.accent:r.coat
}
const collections=[runners,boards]
const account={coins:100,owned:[[0,1,2],[0,1,2]],using:[0,0]}
let savedHere=true
try{
 const save=JSON.parse(localStorage.getItem('dashStore1')||'null')
 if(save){
  if(Number.isSafeInteger(save.coins)&&save.coins>=0)account.coins=save.coins
  collections.forEach((data,k)=>{
   account.owned[k]=data.filter(e=>e.cost===0||save.owned?.[k]?.includes(e.i)).map(e=>e.i)
   if(account.owned[k].includes(save.using?.[k]))account.using[k]=save.using[k]
  })
 }
}catch{savedHere=false}
let hero=runners[account.using[0]],chosen=boards[account.using[1]]
let needsSave=false,savedAt=0
function saveAccount(){
 try{localStorage.setItem('dashStore1',JSON.stringify(account));savedHere=true}catch{savedHere=false}
 needsSave=false;savedAt=performance.now()
}
function bankCoin(){
 account.coins++;needsSave=true
 if(performance.now()-savedAt>650)saveAccount()
}
window.addEventListener('pagehide',saveAccount)
document.addEventListener('visibilitychange',()=>{if(document.hidden&&needsSave)saveAccount()})
