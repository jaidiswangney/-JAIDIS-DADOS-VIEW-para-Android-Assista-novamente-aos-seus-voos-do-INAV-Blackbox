'use strict';
// Sem argumento, monta a distribuição pública usando somente dados simulados.
const fs=require('fs'),path=require('path'),web=path.join(__dirname,'web');
const text=n=>fs.readFileSync(path.join(web,n),'utf8'),data=n=>fs.readFileSync(path.join(web,n)).toString('base64');
const personal=process.argv[2];
const dest=process.argv[3]||path.join(__dirname,'app/src/main/assets/index.html');
function demo(){
 const samples=[],radio=[];
 for(let i=0;i<=630;i++){
  const t=i/5,q=t*(2*Math.PI/126),lat=-10+.0016*Math.sin(q),lon=-35+.0025*Math.sin(2*q);
  const dx=.005*Math.cos(2*q)*Math.cos(Math.PI/18),dy=.0016*Math.cos(q);
  const yaw=(Math.atan2(dx,dy)*180/Math.PI+360)%360,alt=Math.max(0,Math.sin(q/2)*95);
  samples.push([t,+lat.toFixed(7),+lon.toFixed(7),+(32+alt).toFixed(2),null,
    +(Math.hypot(dx,dy)*111195*2*Math.PI/126*3.6).toFixed(2),+yaw.toFixed(2),13+Math.round(2*Math.sin(q*3)),
    +(16.5-t/100).toFixed(2),22*Math.sin(q*2),0,0,null,+yaw.toFixed(2)]);
  radio.push([t*1e6,1500+Math.round(240*Math.sin(2*q)),1500+Math.round(110*Math.cos(q)),
    1500+Math.round(260*Math.sin(q*2)),1250+Math.round(500*Math.sin(q/2))])
 }
 return {name:'Voo simulado',type:'Asa fixa',typeBasis:'declared',source:'Demonstração',radio,samples,flightEnd:126}
}
const initial=personal?JSON.parse(fs.readFileSync(path.join(personal,'flight-data.json'))):demo();
const terrain=personal?fs.readFileSync(path.join(personal,'offline-area.json'),'utf8'):'null';
const css=text('style.css')+'\n'+text('phone.css');
const shell=text('index.html').replaceAll('__LOGO__','data:image/png;base64,'+data('mark.png')).replace('__MARK__','data:image/webp;base64,'+data('mark.webp')).replace('__CSS__',()=>css);
function script(type,id,body){
 if(/<\/script/i.test(body))throw Error('Verifique o conteúdo de '+id);
 return '<script type="'+type+'" id="'+id+'">'+body+'</script>\n'
}
const scripts=names=>names.map(n=>text(n+'.js')).join('\n;\n');
const main=scripts(['airframe','flight','local','icons','import','map','display','phone','app']);
new Function(main);
let credits=text('licenses.txt');
if(personal)credits=fs.readFileSync(path.join(personal,'licenses.txt'),'utf8');
const content=script('text/plain','shell',Buffer.from(shell).toString('base64'))+
 script('application/json','offline-area',terrain)+script('application/json','flight-data',JSON.stringify(initial))+
 script('text/plain','licenses',credits)+script('text/plain','decoder',scripts(['airframe','log']))+
 script('text/javascript','program',main);
fs.mkdirSync(path.dirname(dest),{recursive:true});
fs.writeFileSync(dest,shell.replace('<!--APP-->',()=>content));
console.log('Interface pronta',initial.name,fs.statSync(dest).size);
