// Perspective texture mapping for vertical walls and flat or sloped decks.
// Sample at screen-space intervals so distant scenery costs very little.
function wall(name,wx,y,z,h,len,flip=false){
 let img=art[name],k=(wx-A)*F
 if(z+len<.7||Math.abs(k)<1)return
 let a=X+k/Math.max(.7,z),b=X+k/(z+len)
 let left=Math.max(0,Math.floor(Math.min(a,b))),right=Math.min(W,Math.ceil(Math.max(a,b)))
 if(left>=right)return
 while(img.small&&img.height>h*F/Math.max(z,.9)*2.4)img=img.small
 const step=home?1:Math.max(lightRender?5:3,Math.ceil((right-left)/(lightRender?34:54)))
 for(let start=left;start<right;start+=step){
 let end=Math.min(right,start+step),q=k/((start+end)/2-X)
 let u=(q-z)/len,du=(end-start)*q*q/(Math.abs(k)*len)
 let sw=Math.min(img.width,Math.max(1,du*img.width)),sx=clamp((flip?1-u:u)*img.width-sw*.5,0,img.width-sw)
 g.drawImage(img,sx,0,sw,img.height,start,Y+(C-y-h)*F/q,end-start+.36,F*h/q+.4)
 }}
function deck(name,a,z,w,len,h=0,rise=0){
 let img=art[name],slope=rise/len,k=F*(C-h+slope*z),row=Y-F*slope
 if(z+len<1||k<=0)return
 let up=Math.max(0,Math.floor(row+k/(z+len))),down=Math.min(H,Math.ceil(row+k/Math.max(z,1)))
 if(up>=down)return
 while(img.small&&img.width>F*w/Math.max(z,1)*2)img=img.small
 let step=home?1:Math.max(lightRender?3:2,Math.ceil((down-up)/(lightRender?74:110)))
 for(let y=up;y<down;y+=step){
 let dy=Math.min(step,down-y),q=k/(y+.5*dy-row),u=1-(q-z)/len,sh=clamp(img.height*q*q*dy/k/len,1,img.height)
 let sy=clamp(img.height*u-.5*sh,0,img.height-sh)
 g.drawImage(img,0,sy,img.width,sh,X+(a-A-w*.5)*F/q,y,w*F/q,dy+.25)}
}
function plate(name,a,b,z,w,h){
 if(z<=.7)return
 let [left,top]=p(a-w/2,b+h,z)
 if(left>W||left+w*F/z<0||top>H||top+h*F/z<0)return
 let img=art[name]
 while(img.small&&img.width>w*F/z*1.8)img=img.small
 g.drawImage(img,left,top,w*F/z,h*F/z)
}
function streets(){
 let width=Math.max(1.06*W,2.16*F,3.15*Y),ht=width*.375
 rect(0,0,W,H,'#bd8563')
 g.drawImage(art.sky,X-width/2-A*F*.012,Y-ht*.88,width,ht)
 if(Y>ht*.88)rect(0,0,W,Y-ht*.88+1,'#184e79')
 for(let i=0;i<9;i++){
 let q=(time*.012+i*.014)%1,a=X+W*(q-.4),b=Y-H*(.135+.036*Math.cos(i*7.12)),f=Math.sin(time*3+i)*.003*H
 line('#533f39ac',H*.0017,a-5,b+f,a,b+2,a+5,b+f)}
 floor(0,1,10.65,145,'#876b5a')
 for(let i=10;i>=0;i--)deck('bed',0,5.25*i-d%5.25,10.5,5.25)
 for(let a of [-L,0,L])for(let u of sides){
 let r=a+u*.94
 floor(r,1,.186,124,'#2c292b',.018);floor(r,1,.108,124,'#422d26',.079)
 floor(r,1,.12,124,vertical(Y,H,'#f4dcb7','#a8a49a'),.11)
 floor(r-.038,1,.023,124,'#fff5da',.114)
 }
 for(let i=0;i<6;i++){
 let q=i*18-d%18
 if(q>1)path('#1b203b4a',[p(-5.4,0,q),p(-5.4,0,q+10),p(-1.5,0,q+7),p(-2.5,0,q+2)])}
 for(let u of sides){
 box(u*6.2,0,.8,2,.28,114,'#c09972','#825639','#ddaf7c')
 floor(u*5.29,1,.15,114,'#ffcf88',.29)
 for(let i=7;i>=0;i--){
 let z=i*9-d%9,n=i+Math.floor(d/9)+(u+1)*4,high=6.7+Math.sin(n*11)*.94+((n+1)%3)*.84,k=['#9c5341','#ce9063','#6f423c','#b66844','#806856'][n%5],a=u*7.17
 if(z+9<1)continue
 box(u*10.2,.25,z,6,high,8.99,k,k,'#c18b68')
 wall('wall'+(n%5),a,.25,z,high,9,u>0)
 box(u*10.2,high+.25,z,6.37,.21,9,'#a67c57','#76432a','#ffd191')
 box(u*9.62,high+.46,z+2.6,3.8,.98,3.75,'#ae7052','#694641','#f8c296')
 if(z<46&&n%3===1){
 let m=z+4,hh=high+1.43
 box(u*8.64,hh,m,.042,2.55,.065,'#2f2624')
 face(u*8.64,hh+2.48,m,()=>{
 let v=.06*Math.sin(anim*3+n)
 path('#f3efe6',[[0,0],[u*.37,.02],[u*.37,.92],[0,.9]])
 path('#06553f',[[u*.35,.02],[u*.96,.08+v],[u*1.71,-.02+v],[u*1.71,.87+v],[u*.96,.98+v],[u*.35,.92]])
 oval(u*.99,.49+v,.27,.27,white);oval(u*1.075,.411+v,.246,.246,'#06553f');text('★',u*1.21,.445+v,.21,white)
 })
 }
 if(n%2===0){
 box(u*8.31,high+1.43,z+3,1.03,1,1.47,'#51433c','#332a2d','#ac896e')
 for(let v of [.22,.75])box(u*8.31,high+1.43+v,z+2.99,1.06,.08,1.54,'#2a2828')}
 if(z<31){
 let ht=high*.47+.23
 box(u*6.89,ht-.09,z+.2,.82,.17,8.6,'#ad7353','#643d32','#d19f71')
 wall('balcony',u*6.5,ht,z+.22,.76,8.58)
 for(let m of [1.1,4.6,7.4])box(u*6.99,ht-.61,z+m,.55,.53,.21,'#663d27','#825039')
 let y=high*.308+.13
 box(u*6.45,y,z+.04,1.56,.12,8.88,'#693327','#993422','#bd5730')
 wall('awning',u*5.66,y-.3,z+.04,.46,8.9)
 for(let m=0;m<10;m++)box(u*6.44,y+.1,z+m*.89,1.53,.034,.89,'#934c30',null,m%2?'#ffe2ab':'#b43826')
 for(let m=3;m>=0;m--){
 let q=z+.24+2.19*m
 box(u*6.46,.28,q,1.03,.65,1.94,'#603821','#70422c','#ae6940')
 for(let extra of [.12,.48])box(u*6.46,.28+extra,q,1.07,.05,1.96,'#b58959','#a06b43')
 if(q>1&&q<16){
 for(let j=0;j<6;j++){
 let t=q+.16+j*.31,fc=['#d8651e','#bbc348','#dd4533','#d19e30'][(n+m)%4]
 face(u*6.12,.95,t,()=>{oval(0,0,.16,.14,vertical(-.13,.14,fc,'#873b18'));oval(-.045,-.076,.052,.028,'#ffe69c90');oval(.021,-.13,.05,.02,'#446638')})}}
 }}
 if(n%2===0&&z>1.2&&z<35){
 let b=u*5.73
 box(b,.25,z,.115,5.37,.12,'#332a26','#1a1718')
 box(b,3.73,z-.04,1.89,1.06,.19,'#292121','#603829')
 let boards=[['لاہور','LAHORE'],['چائے','CHAI'],['بازار','BAZAAR'],['انارکلی','ANARKALI']]
 face(b,3.74,z-.08,()=>{
 let t=boards[(n/2+(u>0?1:0))%4]
 round(-.91,-1,1.82,.99,.04,'#391e1d')
 round(-.9,-.97,1.8,.94,.04,n%4?'#164139':'#842e27')
 rect(-.84,-.92,1.68,.022,'#ecbf78');rect(-.84,-.12,1.68,.022,'#ecbf78')
 lettering(t[0],0,-.51,.4,'#fff2c6','serif');lettering(t[1],0,-.2,.226,'#ffe6ab')
 })
 }
 if(z>1&&z<55&&n%3===1){
 let a=u*5.47;box(a,0,z,.104,6.54,.12,'#57433a','#241e1f')
 box(a-u*.48,6.46,z,1.15,.085,.12,'#513933')
 face(a-u*.96,6.46,z,()=>{round(-.21,0,.42,.18,.08,'#2c2729');oval(0,.18,.154,.048,'#fff7d4');glow(0,.2,.46,'#ffb65177')})
 for(let j=0;j<2;j++){let e=Math.max(.7,z-27);let pts=[];for(let m=0;m<=12;m++){let q=e+(z-e)*m/12;pts.push(...p(a-u*(.16+j*.29),6.48-.81*Math.sin(Math.PI*(z-q)/27),q))}line('#362b29c9',Math.min(2,F*.017/z+.4),...pts)}
 }
 }}
 for(let i=0;i<2;i++){
 let z=27+i*54-d%54
 if(z<1.2||C>6.75)continue
 for(let u of sides){
 let a=5.34*u
 box(a,0,z,.19,7.23,.31,'#503f34','#2b2d30','#b9ad96')
 box(a,0,z,.37,.89,.51,'#665846','#423829','#9c866c')
 face(a,0,z,()=>{
 line('#524637',.055,0,-5.47,-1.08*u,-6.62)
 for(let y=1;y<6.5;y+=.55)rect(-.135,-y,.27,.06,'#252126')
 round(-.247,-5.08,.494,1.26,.12,'#1c1c20')
 for(let j=0;j<3;j++){
 let k=j===0?'#ff402e':j===1?'#dd9928':'#35ffaf',on=(i+j+(u+1))%3===0
 oval(0,-4.84+.38*j,.143,.143,on?k:'#393433')
 if(on)glow(0,-4.84+.38*j,.38,k+'99')}
 }) }
 face(0,6.57,z,()=>{
 for(let j=0;j<18;j++)line('#493c34',.038,-5.34+j*.594,j%2?-.5:0,-5.34+(j+1)*.594,j%2?0:-.5)
 for(let y of [0,-.53]){rect(-5.47,y,10.94,.084,'#39302f');rect(-5.47,y,10.94,.018,'#d9a577')}
 }) }
 // Suspended flags and signal lights.
 for(let i=2;i>=0;i--){
 let z=i*26+15-d%26
 if(z<2.5||C>6.2)continue
 face(0,7.32,z,()=>{
 for(let j=-12;j<12;j++){
 let a=j*.55,b=a+.55,u=1.23-a*a*.027,v=1.23-b*b*.027
 line('#352125',.018,a,u,b,v)
 path(['#b7372b','#e29827','#056752','#fff1cd'][(j+12)%4],[[a,u],[b-.044,v],[a+.23+.065*Math.sin(time*2+j),u+.64]])}
 })}
 let horizon=Y+F*C/95
 g.save();g.translate(X,horizon);g.scale(1,.54);glow(0,0,F*.48,'#ffd99ea6');g.restore()
}
function rollingStock(a,z,type,moving=false,onRoof=false){
 let train=type==='train',rick=type==='car',len=train?16:rick?2.6:6.6,w=train?3:rick?2:2.86,h=train?3.86:rick?2.36:3.85
 if(z+len<.6||z>95)return
 if(z>46){
 box(a,.18,z+.15,w-.09,h-.24,len-.15,'#174039',train?'#113e38':'#824022','#b49e7a')
 if(train){plate('cab',a,.49,z,3,3.37);plate('hood',a,.83,z,2.36,1.33);plate('buffer',a,.035,z,3.09,.9)}
 else plate(rick?'auto':'lorry',a,0,z,rick?2.01:3.36,rick?2.4:4.395)
 return}
 let u=Math.sign(A-a),e=a+u*w*.5,visible=Math.abs(a-A)>w*.5
 if(moving){floor(a,z-10,2.74,10,'#fe2c203d',.12);for(let t=1;t<=3;t++)floor(a,z-t*3,2.7,.35,'#ff453fbc',.12)}
 floor(a+.46,z-.08,w+1.02,len+1,'#291d2f54',.121)
 floor(a,z-.25,w+.28,len+.53,'#150e18ac',.123)
 if(train){
 if(z>4&&moving){
 for(let j=0;j<5;j++){
 let t=(j*.125+anim*.7)%1
 face(a+.52*t,3.99+1.5*t,z+3+4*t,()=>glow(0,0,.44+t*.82,'#43382f'+Math.floor(48*(1-t)).toString(16).padStart(2,'0')))}}
 // Lower chassis, six-axle bogies, passenger carriage and power car.
 box(a,.29,z+.33,2.37,.53,len-.4,'#15181d','#1b1c20')
 if(visible)for(let t of [12.47,6.42,2.55,.35])wall('bogie',a+u*1.38,.05,z+t,.79,t<5?2.14:3.05)
 box(a,.79,z+5.4,2.49,2.75,.4,'#15141b','#191820','#342e2b')
 box(a,.77,z+5.8,3,2.78,10.2,'#12463c','#13473d','#acb3a2')
 if(visible)wall('coach',e,.76,z+5.8,2.8,10.2,u<0)
 for(let i=0;i<4;i++)box(a,3.52+.078*i,z+5.8,3-.14*i,.084,10.2,'#8c887b','#a69f8c','#d4c5aa')
 box(a,.76,z+.58,3,2.86,4.9,'#0d443a','#174439','#526865')
 if(visible)wall('engine',e,.76,z+.58,2.86,4.9)
 box(a,3.59,z+.58,2.94,.18,4.9,'#234039','#918c77','#c7bda6')
 box(a,3.77,z+.65,2.7,.09,4.73,'#788581','#697771','#cbc6af')
 plate('cab',a,.49,z+.55,3.05,3.39)
 box(a,3.63,z+.38,3.08,.066,.49,'#182e29','#25302f','#ccbfab')
 box(a,.88,z+.071,2.29,1.26,.54,'#0d4238','#003a32','#3c8974')
 plate('hood',a,.83,z+.03,2.36,1.33)
 plate('buffer',a,.035,z,3.09,.9)
 for(let sign of sides){
 let b=a+sign*1.34
 box(b,.86,z-.026,.046,.89,.08,'#ffda77','#a36d31')
 box(b,1.71,z-.024,.05,.05,.73,'#ffdf95','#e2b65f','#ffefc3')
 box(b,.83,z-.035,.22,.072,.54,'#222830','#101b20','#8d8674')
 box(a+sign*1.523,2.43,z+.43,.108,.38,.12,'#151819','#303130')
 }
 if(!onRoof){
 if(C>3.86)deck('roof',a,z+5.85,2.68,10.1,3.85)
 for(let f of [2.22,3.65]){box(a,3.86,z+f,1.5,.107,1.1,'#535c59','#434a4d','#5e6764')
 for(let j=0;j<8;j++)floor(a,z+f+.13*j,1.32,.046,'#272d2c',3.971)}
 for(let j=0;j<12;j++)floor(a,z+6+j*.82,2.68,.051,'#777c71',3.842)
 }
 if(z>1){
 let pulse=moving?.9+.08*Math.sin(anim*12):.45
 for(let sign of sides)face(a+sign*.78,1.046,z,()=>{glow(0,0,pulse,'#ffb75094');glow(0,0,pulse*.44,'#fff1b0bf');oval(0,0,.075,.075,'#fffadb')})
 face(a,3.28,z+.51,()=>{glow(0,0,pulse*.72,'#ffe79383');if(moving)for(let s of sides){glow(s*1.32,.033,.45,'#ff3321a9');oval(s*1.32,.033,.058,.058,'#ff451a')}})}
 }else{
 box(a,.28,z+.38,w-.24,.71,len-.6,'#17171c','#2a2525')
 if(!rick){
 box(a,.84,z+2.16,2.86,2.99,4.44,'#cd6537','#006673','#f5b145')
 if(visible)wall('truckSide',e,.84,z+2.16,2.99,4.44)
 for(let j of [.48,4.42,5.57]){
 let q=z+j
 if(visible)wall('tyre',e,.05,q,.86,1.01)
 }
 }
 box(a,.65,z+.32,w-.25,rick?1.62:2.68,rick?2.23:2.14,'#094039','#045853','#e7aa3b')
 box(a,1.76*(rick?.69:1),z+.48,w-.22,rick?.75:.94,1.38,'#214052','#1b3441','#9e7649')
 if(visible){wall('door',a+u*(w-.18)/2,rick?.5:.82,z+.33,rick?1.6:2.27,1.73);if(rick)wall('tyre',e,.05,z+1.53,.63,.61)}
 box(a,rick?2.12:3.15,z+.22,w,.17,2.35,'#d86a26','#c88b29','#f5bc4f')
 if(!rick)box(a,.63,z+.03,2.58,.78,.46,'#1b4343','#90233a','#f5bc38')
 plate(rick?'auto':'lorry',a,0,z,rick?2.01:3.36,rick?2.4:4.395)
 if(!rick&&z>1)for(let s of sides)face(a+s*.98,1.04,z,()=>glow(0,0,.37,'#ffbc5166'))
 }
 if(onRoof){deck('roof',a,z,2.83,len,h);for(let side of sides)floor(a+side*1.38,z,.076,len,'#ffc543',h+.005)}
}
function incline(o,z){
 if(z<.5)return
 let a=L*o.l,b=z-12,h=o.h,near=Math.max(.5,b)
 for(let sign of sides){
 let m=a+sign*1.39
 path('#253532',[p(m,0,near),p(m,(near-b)*h/12,near),p(m,h,z),p(m,0,z)])
 for(let j=0;j<6;j++){
 let q=z-j*2
 if(q<.6)continue
 box(m,0,q,.086,(q-b)*h/12,.08,'#614539','#b49152')
 if(q>2.5)line('#826137',F*.084/q,...p(m,0,q-2),...p(m,(q-b)*h/12,q))}}
 deck('ramp',a,b,2.85,12,0,h)
}
