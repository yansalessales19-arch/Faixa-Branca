
// ===== 5 SAVES =====
function telaSaves(novo){const e=$('lobby');e.innerHTML='<h2></h2><div class="saves"></div>';
 e.firstChild.textContent=novo?'Nova carreira: escolha um save':'Suas carreiras';const l=e.lastChild;
 const bt=(t,f)=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>f(b);l.append(b)};let n=0;
 for(let i=1;i<=5;i++){const d=ler(i),tem=d&&d.hist;if(!novo&&!tem)continue;n++;
  const info=tem?`Faixa ${BELTS[d.faixa||0][0]} · nível ${d.nivel} · dia ${d.dia||1}`:'vazio';
  bt(`Save ${i}: ${info}`,b=>{if(!novo){usaSlot(i);return cidadeVai()}
   if(tem&&!b.dataset.ok){b.dataset.ok=1;b.textContent=`Apagar o Save ${i}? Toque de novo`;return}
   slot=i;zera({});grava();criar(true)})}
 if(!novo&&!n){e.firstChild.textContent='Nenhuma carreira ainda';bt('Nova carreira',()=>telaSaves(true))}
 bt('Voltar',lobby)}
function zera(d){for(const k in save)delete save[k];Object.assign(save,JSON.parse(PADRAO),d);iniciaPontos();
 save.dataInicio=save.dataInicio||'2026-01-05T12:00:00';save.horaJogo=save.horaJogo||19*60+30;save.dia=save.dia||1;
 for(const k of ['diaSemana','aulasFeitas','lutasDoDia','etapaAula','diasCarreira'])save[k]=save[k]||0;
 if(save.faixa===undefined){let b=0;while(b<8&&save.nivel>=INI[b+1])b++;save.faixa=b}
 if(save.log===undefined)Object.assign(save,{log:[],v:0,d:0,tr:0,ex:[],xp:0});if(!save.corte)save.corte="curto";if(!Array.isArray(save.alunosNovos))save.alunosNovos=[];
 px=-9;pz=1.8;rumo=0;returningHome=false;aperta.clear();dx=dz=0}
function usaSlot(i){slot=i;zera(ler(i));grava()}
// ===== CONTROLE DE TOQUE =====
if(matchMedia('(pointer:coarse)').matches){
 const j=document.createElement('div');j.id='joy';j.hidden=true;j.innerHTML='<i></i>';document.body.append(j);let id=null;
 const para=()=>{id=null;dx=dz=0;j.firstChild.style.transform=''};
 const move=e=>{if(e.pointerId!==id)return;const r=j.getBoundingClientRect();let x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;
  const m=Math.hypot(x,y),k=Math.min(1,42/(m||1));j.firstChild.style.transform=`translate(${x*k}px,${y*k}px)`;
  dx=Math.abs(x)>16?Math.sign(x):0;dz=Math.abs(y)>16?Math.sign(y):0};
 j.onpointerdown=e=>{id=e.pointerId;j.setPointerCapture(id);move(e)};j.onpointermove=move;j.onpointerup=j.onpointercancel=para;
 setInterval(()=>{const some=!((modo=='cidade'||modo=='viagem')&&$('lobby').hidden&&!pausa&&!$('baixo').querySelector('p'));if(some&&!j.hidden)para();j.hidden=some},150);
 $('comecar').addEventListener('click',()=>{const p=document.documentElement.requestFullscreen?.();p?.catch(()=>{})})}
