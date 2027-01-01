const fs=require('fs'),assert=require('node:assert/strict')
let dummy=new Proxy(function(){},{get(t,k){ if(k==='globalAlpha')return 1;if(k==='createImageData'||k==='getImageData')return (w,h)=>({data:new Uint8ClampedArray((w||384)*(h||120)*4)});return dummy},apply(){return dummy}})
const els={}
function el(){return {children:[],dataset:{},style:dummy,classList:dummy,append(...kids){this.children.push(...kids)},replaceChildren(...kids){this.children=kids},getContext:()=>dummy,click(){this.onclick?.()},setAttribute(){},blur(){},showModal(){this.open=true},close(){this.open=false;this.onclose?.()}}}
global.window=global;global.document={getElementById:id=>els[id]??=el(),createElement:el,addEventListener(){}}
global.addEventListener=()=>{};global.innerWidth=390;global.innerHeight=844;global.matchMedia=()=>({matches:true})
global.localStorage={getItem(k){return this[k]},setItem(k,v){this[k]=v}};global.devicePixelRatio=1
global.Path2D=class {lineTo(){}closePath(){}};global.Audio=class{play(){return Promise.resolve()}pause(){}}
global.requestAnimationFrame=()=>{}
let html=fs.readFileSync("game/index.html","utf8")
let js=[...html.matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g)].map(m=>m[1]?fs.readFileSync('game/'+m[1],'utf8'):m[2]).join('\n').replace('makeMaterials();installPads();setupStore();ui();requestAnimationFrame(frame)','')
eval(js+'\n'+fs.readFileSync("tests/test-game.cjs","utf8"))
