'use strict';
const el=id=>document.getElementById(id);
function choose(p,o,d,s,t){
 if(p==='describe')return 0;
 if(d==='cluster')return 20;
 if(d==='paired'){if(o==='quant'&&p==='compare')return t==='rank'?14:2; if(o==='ordinal'&&p==='compare')return 14;return 20;}
 if(p==='bayes')return o==='binary'&&s==='one'?19:null;
 if(o==='time')return p==='predict'||s==='multi'?18:s==='two'||s==='one'||s==='many'?17:null;
 if(p==='predict')return o==='binary'&&s!=='one'?13:o==='quant'?(s==='numeric'?11:s==='multi'?12:null):null;
 if(p==='associate')return o==='quant'&&s==='numeric'?10:o==='quant'&&s==='multi'?12:(o==='cat'||o==='binary')&&['two','many'].includes(s)?9:o==='binary'&&['numeric','multi'].includes(s)?13:null;
 if(o==='ordinal'||(o==='quant'&&t==='rank'))return s==='two'?15:s==='many'?16:null;
 if(o==='quant')return ({one:1,two:3,many:4,factorial:5})[s]??null;
 if(o==='binary')return ({one:6,two:7,many:9})[s]??null;
 if(o==='cat')return ({one:8,two:9,many:9})[s]??null;
 return null;
}
function recommend(){const i=choose(...['purpose','outcome','design','structure','target'].map(k=>el(k).value));const m=methods[i];el('checked').checked=false;el('method').textContent=m?m[0]:'No single recommendation';el('estimand').textContent=m?'Target: '+m[2]:'Clarify the outcome, design and estimand.';el('checks').textContent=m?m[3]:'This combination needs a more specific analysis plan.';el('report').textContent=m?m[4]:'Seek statistical guidance before proceeding.';el('links').replaceChildren();if(m&&m[1]){const a=document.createElement('a');a.href=`chapter-${String(m[1]).padStart(2,'0')}.html`;a.textContent=`Explore chapter ${m[1]}`;el('links').append(a,' · ');const b=document.createElement('a');b.href='software.html';b.textContent='Software learning center';el('links').append(b);}}
el('recommend').onclick=recommend;
let current=-1,attempts=0,correct=0,answered=false;
methods.forEach((m,i)=>{const option=document.createElement('option');option.value=i;option.textContent=m[0];el('answer').append(option);});
function next(){let n;do{n=Math.floor(Math.random()*methods.length)}while(n===current);current=n;answered=false;el('scenario').textContent=methods[n][5];el('answer').selectedIndex=-1;el('feedback').textContent='';el('submit').disabled=false;}
el('submit').onclick=()=>{if(answered||el('answer').selectedIndex<0)return;answered=true;attempts++;const ok=Number(el('answer').value)===current;if(ok)correct++;el('feedback').textContent=(ok?'Correct. ':'Preferred answer: ')+methods[current][0]+'. Target: '+methods[current][2]+'. '+methods[current][3];el('score').textContent=`Score: ${correct} / ${attempts}`;el('submit').disabled=true;};el('next').onclick=next;
function library(){const q=el('search').value.toLowerCase();el('library').replaceChildren();methods.filter(m=>m.slice(0,5).join(' ').toLowerCase().includes(q)).forEach(m=>{const d=document.createElement('details'),s=document.createElement('summary'),p=document.createElement('p');s.textContent=m[0];p.textContent=m[2]+'. '+m[3]+' '+m[4];d.append(s,p);el('library').append(d);});}el('search').oninput=library;next();library();recommend();
