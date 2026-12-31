
// ===== PAÍSES, TORNEIOS, CIDADE DO HOTEL E MODO ASSISTIR (v22) =====
const nomePais=c=>PAISES[c]?PAISES[c][IDIOMA=='es'?1:0]:'';
function setPais(c){pais=c;try{localStorage.setItem('fb_pais',c)}catch(e){}}
function telaPais(volta){const e=$('lobby');e.hidden=false;
 e.innerHTML='<h2>Escolha seu país · Elige tu país</h2><div class="fila" style="width:min(520px,100%)"></div>';
 Object.keys(PAISES).forEach(c=>{const b=document.createElement('button');b.textContent=PAISES[c][IDIOMA=='es'?1:0];if(c==pais)b.className='sel';
  b.onclick=()=>{setPais(c);window.nuvem?.();if(idiomaDe(c)!=IDIOMA){try{sessionStorage.setItem('fb_direto',1)}catch(x){}location.reload()}else volta()};e.lastChild.append(b)})}
const _lbPais=lobby;lobby=()=>{_lbPais();if(!pais)telaPais(lobby)};
const _tcPais=telaConta;telaConta=msg=>{_tcPais(msg);const c=$('telaDaConta'),b=document.createElement('button');
 b.textContent='País: '+(nomePais(pais)||'—');b.onclick=()=>telaPais(()=>telaConta());c.insertBefore(b,c.lastChild)};

// bandeiras desenhadas para as costas do kimono
const flagCache={};
function texturaBandeira(c){if(flagCache[c])return flagCache[c];const cv=document.createElement('canvas');cv.width=256;cv.height=224;const x=cv.getContext('2d');
 const r=(cor,a,b,w,h)=>{x.fillStyle=cor;x.fillRect(a,b,w,h)},bola=(cor,a,b,rr)=>{x.fillStyle=cor;x.beginPath();x.arc(a,b,rr,0,7);x.fill()},
 tri=(cor,pts)=>{x.fillStyle=cor;x.beginPath();pts.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.fill()},H=160,
 faixas=(...l)=>{const t=l.reduce((s,v)=>s+v[1],0);let y=0;l.forEach(([cor,p])=>{r(cor,0,y,256,H*p/t+1);y+=H*p/t})};
 ({ar:()=>{faixas(['#74acdf',1],['#fff',1],['#74acdf',1]);bola('#f6b40e',128,80,18)},
 bo:()=>faixas(['#d52b1e',1],['#f9e300',1],['#007934',1]),
 br:()=>{r('#009b3a',0,0,256,H);tri('#fedf00',[[128,14],[238,80],[128,146],[18,80]]);bola('#002776',128,80,36)},
 cl:()=>{faixas(['#fff',1],['#d52b1e',1]);r('#0039a6',0,0,80,80);bola('#fff',40,40,14)},
 co:()=>faixas(['#fcd116',2],['#003893',1],['#ce1126',1]),
 ec:()=>{faixas(['#ffd100',2],['#034ea2',1],['#ed1c24',1]);bola('#6b8f3a',128,80,22)},
 gy:()=>{r('#009e49',0,0,256,H);tri('#fff',[[0,0],[256,80],[0,160]]);tri('#fcd116',[[0,8],[238,80],[0,152]]);tri('#000',[[0,0],[132,80],[0,160]]);tri('#ce1126',[[0,10],[116,80],[0,150]])},
 py:()=>{faixas(['#d52b1e',1],['#fff',1],['#0038a8',1]);bola('#2e7d32',128,80,16)},
 pe:()=>{r('#fff',0,0,256,H);r('#d91023',0,0,85,H);r('#d91023',171,0,85,H)},
 sr:()=>{faixas(['#377e3f',2],['#fff',1],['#b40a2d',4],['#fff',1],['#377e3f',2]);bola('#ecc81d',128,80,20)},
 uy:()=>{faixas(...[0,1,2,3,4,5,6,7,8].map(i=>[i%2?'#0038a8':'#fff',1]));r('#fff',0,0,90,89);bola('#fcd116',45,45,22)},
 ve:()=>{faixas(['#ffcc00',1],['#00247d',1],['#cf142b',1]);for(let i=0;i<8;i++){const a=Math.PI*(1.1+i*.114);bola('#fff',128+Math.cos(a)*40,104+Math.sin(a)*30,4)}}})[c]();
 r('#fff',0,H,256,64);x.fillStyle='#111';x.font='bold 34px system-ui';x.textAlign='center';x.fillText(nomePais(c).toUpperCase(),128,H+44,248);
 return flagCache[c]=new THREE.CanvasTexture(cv)}
function bandeira(b,c){if(b.placa){b.tronco.remove(b.placa);b.placa=null}if(!c)return;
 const p=new THREE.Mesh(new THREE.PlaneGeometry(.27,.24),new THREE.MeshBasicMaterial({map:texturaBandeira(c)}));p.position.set(-.19,.36,0);p.rotation.y=-Math.PI/2;b.tronco.add(p);b.placa=p}
const semBandeiras=()=>[...bon,...extra].filter(Boolean).forEach(b=>bandeira(b,null));

// ----- categorias -----
const CATS={
 novato:{n:'Novato',fases:['Semifinal','Final'],premio:30,meu:1.15,cpu:.8,d:-1},
 experiente:{n:'Experiente',fases:['Quartas de final','Semifinal','Final'],premio:60,meu:1,cpu:1,d:0},
 intermediario:{n:'Intermediário',fases:['Oitavas de final','Quartas de final','Semifinal','Final'],premio:100,meu:.9,cpu:1.15,d:1},
 profissional:{n:'Profissional',grupos:true,premio:1000,meu:.6,cpu:1.45,d:2},
 intercontinental:{n:'Intercontinental',grupos:true,premio:2000,meu:.5,cpu:1.6,d:3,flag:true}};
Object.values(CATS).forEach(c=>{if(c.grupos){c.fases=['Grupos · 1ª luta','Grupos · 2ª luta','Grupos · 3ª luta','Oitavas de final','Quartas de final','Semifinal','Final'];c.dias=[1,1,1,2,2,3,3]}});
const NOMES_T=['Mateo','Santiago','Thiago','Lucas','Joaquín','Diego','Bruno','Rafael','Nicolás','Martín','Gabriel','Sebastián','Andrés','Felipe','Emiliano','Caio','Tomás','Facundo','Iván','Pablo','Renan','Julián','Cristian','Vitor','Alan','Hugo','Marcos','Leandro','Ramiro','Kevin','Murilo','Esteban'];
let especT=null,assiste=null,emLutaT=false;
const torneio=()=>especT||save.torneio;
function novoTorneio(cat,espec){const c=CATS[cat],qtd=c.grupos?32:2**c.fases.length,cods=Object.keys(PAISES);
 const nomes=NOMES_T.slice().sort(()=>Math.random()-.5);
 const j=Array.from({length:qtd},(_,i)=>({n:nomes[i],c:c.flag?cods[i%cods.length]:null,f:.6+Math.random(),v:0}));
 if(!espec)j[0]={n:save.nome||'Você',c:c.flag?pais||'br':null,f:1,v:0,eu:true};
 const t={cat,dia:1,fase:0,j,lutas:[],fora:false,fim:null};t.lutas=montaFase(t,j.map((_,i)=>i));return t}
function grupo(t,g){return[0,1,2,3].map(i=>g*4+i).sort((a,b)=>t.j[b].v-t.j[a].v||(t.j[b].eu?1:0)-(t.j[a].eu?1:0)||t.j[b].f-t.j[a].f)}
function montaFase(t,vivos){const c=CATS[t.cat],L=(a,b)=>({a,b,w:null});
 if(c.grupos&&t.fase<3){const R=[[[0,1],[2,3]],[[0,2],[1,3]],[[0,3],[1,2]]][t.fase],l=[];for(let g=0;g<8;g++)R.forEach(([a,b])=>l.push(L(g*4+a,g*4+b)));return l}
 if(c.grupos&&t.fase==3){const q=[...Array(8)].map((_,g)=>grupo(t,g));return[0,1,2,3,4,5,6,7].map(i=>L(q[i][0],q[i^1][1]))}
 return Array.from({length:vivos.length/2},(_,i)=>L(vivos[2*i],vivos[2*i+1]))}
const minhaLuta=t=>t.lutas.find(l=>l.w===null&&(t.j[l.a].eu||t.j[l.b].eu));
function decide(t,l,w){l.w=w;t.j[w].v++;if((t.j[l.a].eu||t.j[l.b].eu)&&!t.j[w].eu&&!(CATS[t.cat].grupos&&t.fase<3))t.fora=true}
const sorteia=(t,l)=>{const a=t.j[l.a].f**3,b=t.j[l.b].f**3;return Math.random()*(a+b)<a?l.a:l.b};
function avancaFase(){const t=torneio(),c=CATS[t.cat];t.lutas.forEach(l=>{if(l.w===null)decide(t,l,sorteia(t,l))});
 if(t.fase==c.fases.length-1){t.fim=t.lutas[0].w;return}
 const venc=t.lutas.map(l=>l.w);const fimGrupos=c.grupos&&t.fase==2;t.fase++;t.lutas=montaFase(t,venc);
 if(fimGrupos&&t.j[0].eu&&!t.lutas.some(l=>t.j[l.a].eu||t.j[l.b].eu))t.fora=true}

// ----- telas do torneio -----
function painel(html,botoes){let d=$('tor');if(!d){d=document.createElement('div');d.id='tor';document.body.append(d);d.style.cssText='position:fixed;inset:0;z-index:52;overflow:auto;background:#0d1b2ef2;color:#fff;padding:20px 12px;text-align:center'}
 d.hidden=false;d.innerHTML=`<div style="max-width:560px;margin:auto">${html}<div class="fila" style="margin-top:14px"></div></div>`;
 const f=d.querySelector('.fila');botoes.forEach(([txt,fn,go])=>{const b=document.createElement('button');b.textContent=txt;if(go)b.className='go';b.onclick=fn;f.append(b)});return d}
const fecharPainel=()=>{if($('tor'))$('tor').hidden=true};
const rot=(t,i)=>{const p=t.j[i];return`<span style="${p.eu?'color:#f2b632;font-weight:800':''}">${p.n}${p.c?' ('+nomePais(p.c)+')':''}</span>`};
function telaTorneio(){const t=torneio(),c=CATS[t.cat],m=minhaLuta(t),acabou=t.fim!==null;
 cenario('torneio');
 let h=`<h2>🏆 Torneio ${c.n}</h2><p>${c.grupos?`Dia ${t.dia} de 3 · `:''}${c.fases[t.fase]}</p>`;
 if(acabou)h+=`<h3>Campeão: ${rot(t,t.fim)}</h3>`;
 else if(t.fora&&!especT)h+='<p>Você foi eliminado. Dá para continuar acompanhando.</p>';
 else if(m)h+=`<p><b>Sua luta:</b> ${rot(t,m.a)} × ${rot(t,m.b)}</p>`;
 if(!especT&&c.grupos&&!acabou&&(c.premio))h+=save.faixa<=5?'<p>⚠️ Da faixa branca até a azul é impossível vencer este torneio.</p>':'<p>⚠️ Torneio muito difícil.</p>';
 const b=[];const sair=()=>encerraTorneio();
 if(acabou)b.push([especT?'Voltar':'Encerrar torneio',sair,true]);
 else if(m)b.push(['Lutar',lutaTorneio,true]);
 else{const prox=c.grupos&&c.dias[t.fase+1]>t.dia;b.push([prox?'Encerrar o dia e dormir no hotel':t.fase==c.fases.length-1?'Ver o campeão':'Próxima fase',proximaFase,true])}
 b.push(['Assistir luta por luta',telaLutas],['Ver quem está ganhando',telaPlacar]);
 if(!acabou)b.push([especT?'Voltar':t.fora?'Voltar para casa':'Desistir',()=>{if(especT||t.fora)return sair();painel('<p>Desistir do torneio? Você perde a vaga.</p>',[['Sim, desistir',sair],['Não',telaTorneio,true]])}]);
 painel(h,b)}
function telaLutas(){const t=torneio(),c=CATS[t.cat];
 const d=painel(`<h2>${c.fases[t.fase]}</h2><div id="listaL" style="display:grid;gap:6px"></div>`,[['Voltar',telaTorneio,true]]);
 t.lutas.forEach(l=>{if(t.j[l.a].eu||t.j[l.b].eu){if(l.w===null)return}
  const b=document.createElement('button');b.innerHTML=`${rot(t,l.a)} × ${rot(t,l.b)} ${l.w===null?'▶ Assistir':'✔ '+t.j[l.w].n}`;if(l.w!==null)b.disabled=true;else b.onclick=()=>assistir(l);d.querySelector('#listaL').append(b)})}
function telaPlacar(){const t=torneio(),c=CATS[t.cat];let h=`<h2>Placar</h2><p>${c.fases[t.fase]}</p>`;
 if(c.grupos&&t.fase<3)for(let g=0;g<8;g++)h+=`<p><b>Grupo ${'ABCDEFGH'[g]}</b><br>${grupo(t,g).map(i=>rot(t,i)+' · '+t.j[i].v+' vit.').join('<br>')}</p>`;
 else h+=t.lutas.map(l=>`<p>${rot(t,l.a)} × ${rot(t,l.b)}<br>${l.w===null?'<small>aguardando</small>':'Venceu: '+t.j[l.w].n}</p>`).join('');
 painel(h,[['Voltar',telaTorneio,true]])}
function proximaFase(){const t=torneio(),c=CATS[t.cat],dorme=c.grupos&&c.dias[t.fase+1]>t.dia;avancaFase();if(!especT)grava();
 if(!dorme)return telaTorneio();t.dia=c.dias[t.fase];if(!especT)grava();
 painel(`<div style="font-size:60px">🌙 ➜ ☀️</div><h2>Dia ${t.dia}</h2><p>Você dormiu no hotel.</p>`,[['Levantar',()=>especT||t.fora?telaTorneio():viagem(),true]])}

// ----- luta do torneio -----
const PELES=[0xc68642,0x8d5524,0xf1c27d,0xe0ac69];
function lutaTorneio(){const t=torneio(),c=CATS[t.cat],m=minhaLuta(t),i=t.j[m.a].eu?m.b:m.a,op=t.j[i];
 fecharPainel();const r=c.grupos?7:Math.max(0,Math.min(9,save.faixa+c.d));duelar(r,true);emLutaT=true;
 Object.assign(duel,{tor:true,meu:c.meu,cpu:c.cpu,trava:false,imp:!!c.grupos&&save.faixa<=5});
 st[1].n=op.n;viste(bon[1],0x222222,i%2?0x1f4fa8:0xf2f2f2,PELES[i%4],BELTS[c.grupos?Math.max(6,save.faixa):r][1]);
 if(c.flag){bandeira(bon[0],t.j[0].c);bandeira(bon[1],op.c)}hud();titulo(c.fases[t.fase])}
const _tnT=tenta;tenta=(q,m,tm)=>{if(!q&&duel&&duel.tor&&duel.imp&&!pausa){st[0].f-=m.custo;titulo(m.n);hud();botoes();setTimeout(()=>{titulo('Defendeu!');passa(0)},600);return}_tnT(q,m,tm)};
function fechaLuta(g){const t=torneio(),m=minhaLuta(t);emLutaT=false;const eu=t.j[m.a].eu?m.a:m.b;decide(t,m,g?eu:eu==m.a?m.b:m.a);grava()}
const _fhT=fimHist;fimHist=g=>{if(!duel||!duel.tor)return _fhT(g);vivo=false;registra(g);duel=null;fechaLuta(g);
 menu(g?'Vitória no torneio!':'Derrota no torneio.',[['Continuar',telaTorneio]])};

// ----- fim do torneio -----
function encerraTorneio(){semBandeiras();fecharPainel();
 if(especT){especT=null;return dojo()}
 const t=save.torneio,c=CATS[t.cat],campeao=t.fim!==null&&t.j[t.fim].eu;
 if(campeao){save.dinheiro=(save.dinheiro||0)+c.premio}
 delete save.torneio;let n=save.diasCarreira+(c.grupos?t.dia:1);const base=new Date(save.dataInicio+'Z');
 const sem=k=>(base.getUTCDay()+k+6)%7;while(![0,2,4].includes(sem(n)))n++;
 Object.assign(save,{diasCarreira:n,horaJogo:6*60+30,cansado:false,aulaAtiva:false,etapaAula:0,lutasDoDia:0});grava();
 px=-9;pz=1.8;rumo=0;cidadeVai();
 if(campeao)painel(`<div style="font-size:60px">🏆</div><h2>CAMPEÃO!</h2><p>Você ganhou ${c.premio} moedas.</p>`,[['Continuar',fecharPainel,true]])}

// ----- assistir uma luta -----
function assistir(l){const t=torneio(),c=CATS[t.cat];fecharPainel();cenario('assistir');const w=sorteia(t,l),iv=w==l.a?0:1;
 [l.a,l.b].forEach((i,k)=>{viste(bon[k],0x222222,k?0x1f4fa8:0xf2f2f2,PELES[i%4],0x111111);bon[k].g.visible=true;if(c.flag)bandeira(bon[k],t.j[i].c)});
 const alt=()=>Math.random()*2|0,fim=['armlock','triangulo','mataleao','kimura'][Math.random()*4|0];
 const passos=[['Em pé',POS.pe,0],['Queda',POS.lado,alt()],['Guarda',POS.guarda,alt()],['Montada',POS.montada,iv],['Costas',POS.costas,iv],['Finalização!',SUB[fim],iv]];
 assiste={k:0,passos,t:performance.now()};
 const nomes=`${t.j[l.a].n} (kimono branco) × ${t.j[l.b].n} (kimono azul)`;
 const acaba=()=>{if(!assiste||assiste.feito)return;assiste.feito=true;assiste.k=passos.length-1;decide(t,l,w);if(!especT)grava();
  menu(`Venceu: ${t.j[w].n}!`,[['Voltar ao torneio',()=>{assiste=null;semBandeiras();telaTorneio()}]])};
 const passo=()=>{if(!assiste||assiste.passos!==passos||assiste.feito)return;menu(`${nomes}\n${passos[assiste.k][0]}`,[['Pular para o resultado',acaba]]);
  setTimeout(()=>{if(!assiste||assiste.passos!==passos||assiste.feito)return;if(++assiste.k>=passos.length)return acaba();passo()},2200)};passo()}

// ----- cidade do hotel -----
const cidade2=new THREE.Group();S.add(cidade2);cidade2.visible=false;
const bl=(w,h,d,cor,x,y,z)=>malha(new THREE.BoxGeometry(w,h,d),mat(cor),x,y,z,cidade2);
bl(130,.1,34,0x6f9a6a,0,-.12,0);bl(130,.1,6,0x4a505a,0,-.08,0);bl(130,.1,2,0xb9bcc2,0,-.06,4);bl(130,.1,2,0xb9bcc2,0,-.06,-4);
for(let x=-60;x<=60;x+=4)bl(1.6,.11,.14,0xf2f2f2,x,-.07,0);
for(let x=-40,i=0;x<=36;x+=6,i++)[-10,10].forEach((z,k)=>{const h=3+((i*7+k*3)%5)*1.2,cor=[0xc9d8e8,0xe8d5a8,0xd6e3b0,0xe8b4a0,0x9fb3c8][(i+k)%5];bl(4,h,4,cor,x,h/2,z);for(let y=1;y<h-.6;y+=1.2)bl(3.2,.5,.06,0x35507a,x,y,z-Math.sign(z)*2.02)});
// hotel grande
bl(8,11,9,0xf3ead2,-52,5.5,-3);for(let y=2.2;y<10.5;y+=1.4)for(let z=-6.2;z<=.5;z+=1.6)bl(.08,.8,.9,0x3f6f9f,-47.96,y,z);
bl(8.4,.5,9.4,0x8c1f28,-52,11.2,-3);bl(1.6,.14,3.4,0x8c1f28,-47.2,2,-3);bl(.1,1.7,1.8,0x222222,-47.95,.85,-3);
function letreiro(txt,x,y,z){const cv=document.createElement('canvas');cv.width=512;cv.height=96;const g=cv.getContext('2d');g.fillStyle='#10233b';g.fillRect(0,0,512,96);g.fillStyle='#f2b632';g.font='900 56px system-ui';g.textAlign='center';g.fillText(txt,256,68,496);
 const m=new THREE.Mesh(new THREE.PlaneGeometry(6,1.12),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv),side:THREE.DoubleSide}));m.position.set(x,y,z);m.rotation.y=x<0?Math.PI/2:-Math.PI/2;cidade2.add(m)}
letreiro('HOTEL',-47.8,11,-3);
// ginásio do torneio
bl(9,5,12,0xd9dde4,52,2.5,0);bl(9.6,.7,12.6,0x1f4fa8,52,5.3,0);bl(.1,2.6,3.4,0x222222,47.45,1.3,0);bl(.3,3.2,.4,0xf2b632,47.3,1.6,-2);bl(.3,3.2,.4,0xf2b632,47.3,1.6,2);
letreiro('ARENA DE JIU-JITSU',47.3,4.1,0);
let vx=-45,vz=-3,vr=0,vp=0;
function viagem(){fecharPainel();cenario('viagem');vx=-45;vz=-3;vr=0;meu();if(CATS[save.torneio.cat].flag)bandeira(bon[0],save.torneio.j[0].c);
 bon[0].g.visible=true;bon[0].g.scale.setScalar(.7);$('baixo').innerHTML='<button>Lobby</button>';$('baixo').classList.add('storyControls');$('baixo').firstChild.onclick=lobby;
 titulo('Vá do hotel até a arena, no fim da avenida')}
function andaViagem(dt){const anda=-dz,v=shift||corre?5.5:2.6;vr-=dx*dt*2.4;const fx=Math.cos(vr),fz=-Math.sin(vr);
 if(anda){vx=Math.max(-46.5,Math.min(48,vx+fx*anda*dt*v));vz=Math.max(-6.5,Math.min(6.5,vz+fz*anda*dt*v));vp+=anda*dt*(v>3?22:16)}
 bon[0].g.rotation.y=vr;bon[0].g.position.set(vx,0,vz);bon[0].desenha(anda?andar(vp):emPe());
 if(vx>46.3&&Math.abs(vz)<2){aperta.clear();dx=dz=0;semBandeiras();telaTorneio()}
 return[V(vx-fx*4.6,2.8,vz-fz*4.6),V(vx+fx,.95,vz+fz)]}
const _cnT=cenario;cenario=m=>{if(m!='assistir')assiste=null;_cnT(m);semBandeiras();cidade2.visible=m=='viagem';if(m=='viagem'){arena.forEach(o=>o.visible=false);S.background.set(0x8ecbf0)}$('baixo').classList.remove('dojoPanel','storyControls')};

// ----- academia: pedir e acompanhar torneios -----
function pedirTorneio(){if(save.busca)return menu('O mestre já está procurando um torneio para você.',[['Voltar',dojo]]);
 menu('Mestre Nando: Qual torneio você quer que eu procure?',[...Object.entries(CATS).map(([id,c])=>[`${c.n} · ${c.premio} moedas`,()=>{save.busca={cat:id,dia:save.diasCarreira};grava();
  fala(['Mestre Nando: Vou procurar. Se eu encontrar, te chamo no próximo dia, depois do treino.'],dojo)}]),['Voltar',dojo]])}
function acompanhar(){menu('Qual torneio você quer acompanhar?',[...Object.entries(CATS).map(([id,c])=>[c.n,()=>{especT=novoTorneio(id,true);telaTorneio()}]),['Voltar',dojo]])}
const _djT=dojo;dojo=()=>{if(emLutaT&&save.torneio){fechaLuta(false);return telaTorneio()}
 if(save.torneio)return telaTorneio();especT=null;fecharPainel();_djT();
 const f=$('baixo').querySelector('.fila');if(modo!='dojo'||!f||!save.hist||!$('baixo').textContent.includes('Vitórias'))return;$('baixo').classList.add('dojoPanel');
 [['🏆 Pedir torneio ao mestre',pedirTorneio],['👀 Acompanhar torneio',acompanhar]].forEach(([n,fn])=>{const b=document.createElement('button');b.textContent=n;b.onclick=fn;f.append(b)})};
const _cvT=cidadeVai;cidadeVai=()=>{if(save.torneio){especT=null;const t=save.torneio;return CATS[t.cat].grupos&&!t.fora&&minhaLuta(t)?viagem():telaTorneio()}fecharPainel();_cvT()};

try{if(sessionStorage.getItem('fb_direto')){sessionStorage.removeItem('fb_direto');const x=setInterval(()=>{const b=$('comecar');if(!b.disabled){clearInterval(x);b.click()}},50)}}catch(e){}
const _lbT=lobby;lobby=()=>{if(emLutaT&&save.torneio)fechaLuta(false);especT=null;fecharPainel();_lbT()};
