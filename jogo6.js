
const corteAtual=()=>corteDe(save.corte);
// ===== V23: fim do treino, cena do mestre, barbearia, cortes e nome =====
// o mestre chama você pelo nome
const comNome=l=>{let usou=false;return l.map(x=>{x=x.replace(/^(Professor |Mestre )?Nando:/,'Mestre:');
 if(!usou&&save.nome&&x.startsWith('Mestre:')){usou=true;x=x.replace('Mestre:',()=>`Mestre: ${save.nome}!`)}return x})};
const _falaN=fala;fala=(l,f,i)=>_falaN(i?l:comNome(l),f,i);
const _menuN=menu;menu=(t,o)=>_menuN(String(t).replace(/^(Professor |Mestre )?Nando:/,'Mestre:'),o);

const semana=()=>Math.floor((save.diasCarreira||0)/7);
function irCasa(){px=8;pz=-1.45;rumo=Math.atan2(-3.25,-17);cameraTarget=cameraYaw=0;aperta.clear();dx=dz=0;cidadeVai()}
function telaFim(msg){menu(msg,[['Voltar à academia',dojo],['Ir para casa',irCasa]])}
function fimDoDia(msg){save.cansado=true;save.aulaAtiva=false;save.horaJogo=21*60;grava();
 if(save.busca&&(save.diasCarreira||0)>save.busca.dia)return menu(msg,[['Continuar',cenaMestre]]);telaFim(msg)}
function cenaMestre(){const b=save.busca,c=CATS[b.cat];cenario('dojo');hist=true;meu();bon[0].g.visible=true;bon[0].g.position.set(-.6,0,.5);
 const m=npc(1);viste(m,0x222222,0x222228,0x8d5524,'#111');m.g.visible=true;m.g.position.set(3,0,.5);m.g.rotation.y=Math.PI;
 const anda=setInterval(()=>{if(modo!='dojo'||m.g.position.x<=.6)return clearInterval(anda);m.g.position.x-=.07},40);
 delete save.busca;
 if(Math.random()>=.5){save.semTorneio=semana()+1;grava();
  return fala(['Mestre: Procurei, mas não tem nenhum torneio. Vamos tentar na próxima semana.'],()=>telaFim('Treino do dia concluído!'))}
 grava();fala(['Mestre: Encontrei um torneio para você.'],()=>menu(`Torneio ${c.n}. Prêmio: ${c.premio} moedas.${c.grupos&&save.faixa<=5?'\nAviso: da faixa branca até a azul é impossível vencer este torneio.':''}`,
  [['Participar',()=>{especT=null;save.torneio=novoTorneio(b.cat);grava();c.grupos?viagem():telaTorneio()}],['Agora não',()=>telaFim('Treino do dia concluído!')]]))}
const _pedir=pedirTorneio;pedirTorneio=()=>{if((save.semTorneio||0)>semana())return menu('Mestre: Não tem nenhum torneio por agora. Vamos ver de novo na próxima semana.',[['Voltar',dojo]]);_pedir()};

// ver os treinos dos colegas
function verTreinos(){const nomes=ALU.map(a=>a[0]).sort(()=>Math.random()-.5);
 menu('Qual treino você quer ver?',[...[0,2,4].map(i=>[`${nomes[i]} × ${nomes[i+1]}`,()=>mostraTreino(nomes[i],nomes[i+1])]),['Voltar',dojo]])}
function mostraTreino(a,b){cenario('assistir');[a,b].forEach((n,k)=>{const x=ALU.find(v=>v[0]==n);viste(bon[k],0x222222,x[1],x[2],0x111111);bon[k].g.visible=true});
 const alt=()=>Math.random()*2|0,q=alt();
 const passos=[['Em pé',POS.pe,0],['Queda',POS.lado,alt()],['Guarda',POS.guarda,alt()],['Montada',POS.montada,q],['Costas',POS.costas,q],['Finalização!',SUB.mataleao,q]];
 const eu_=assiste={k:0,passos};
 const passo=()=>{if(assiste!==eu_)return;const fim=eu_.k==passos.length-1;
  menu(`${a} × ${b}\n${fim?'Venceu: '+[a,b][q]+'!':passos[eu_.k][0]}`,[[fim?'Voltar à academia':'Sair',dojo]]);
  if(!fim)setTimeout(()=>{if(assiste===eu_){eu_.k++;passo()}},2200)};passo()}
const _djV=dojo;dojo=()=>{_djV();const f=$('baixo').querySelector('.fila');if(modo!='dojo'||!f||!f.textContent.includes('Caminho da Faixa Preta'))return;
 const x=document.createElement('button');x.textContent='👥 Ver treinos dos colegas';x.onclick=verTreinos;f.append(x);
 if(save.cansado)f.querySelectorAll('button').forEach(k=>{if(/Treinar com|Exame/.test(k.textContent))k.disabled=true})};

// barbearia: único lugar (além do começo da carreira) para mudar cabelo e barba
function barbearia(){cenario('barba');meu();bon[0].g.visible=true;const b=$('baixo');b.innerHTML='<p>Barbearia: escolha o seu corte.</p><div class="fila"></div><div class="fila"></div>';
 const [f1,f2]=b.querySelectorAll('.fila');const bt=(f,t,sel,fn)=>{const x=document.createElement('button');x.textContent=t;if(sel)x.className='sel';x.onclick=fn;f.append(x)};
 const troca=fn=>()=>{fn();grava();barbearia()};
 CORTES.forEach(([id,n])=>bt(f1,n,corteAtual()==id,troca(()=>save.corte=id)));
 const cor=document.createElement('input');cor.type='color';cor.value=save.cab;cor.title='Cor do cabelo';cor.oninput=()=>{save.cab=cor.value;meu();bon[0].g.visible=true;grava()};f2.append(cor);
 bt(f2,'Bigode',save.bigode,troca(()=>save.bigode=!save.bigode));bt(f2,'Barba',save.barba,troca(()=>save.barba=!save.barba));
 bt(f2,'Pronto',false,()=>{px=-9;pz=-2.6;rumo=-Math.PI/2;cidadeVai()});f2.lastChild.className='go'}
(()=>{const x=-9,z=-5,fr=z+1.03;bloco(2.6,2,2,0xe9eef5,x,1,z);bloco(2.85,.3,2.2,0x1f4fa8,x,2.1,z);bloco(.65,1.2,.08,0x222222,x,.6,fr);
 [-.82,.82].forEach(d=>bloco(.6,.7,.07,0x75b7d8,x+d,1.05,fr));for(let i=0;i<8;i++)bloco(.14,.12,.14,[0xd52b1e,0xf4f4f4,0x1f4fa8][i%3],x+1.42,.55+i*.12,fr);
 bloco(.9,.1,2.6,0xb9bcc2,x,-.068,z+2.4);
 const cv=document.createElement('canvas');cv.width=512;cv.height=96;const g=cv.getContext('2d');g.fillStyle='#10233b';g.fillRect(0,0,512,96);g.fillStyle='#f2b632';g.font='900 60px system-ui';g.textAlign='center';g.fillText('BARBEARIA',256,70,490);
 const p=new THREE.Mesh(new THREE.PlaneGeometry(2.3,.43),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv)}));p.position.set(x,1.65,fr+.03);cidade.add(p);CASAS.push([x,z])})();
let naBarba=true;
setInterval(()=>{if(modo!='cidade'){naBarba=true;return}const perto=Math.hypot(px+9,pz+3.4)<.85;
 if(perto&&!naBarba&&!$('baixo').querySelector('p')){aperta.clear();dx=dz=0;barbearia()}naBarba=perto},200);
