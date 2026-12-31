
const _cn27=cenario;cenario=m=>{_cn27(m);$('baixo').classList.remove('barbaria')};
const _bb27=barbearia;barbearia=()=>{_bb27();$('baixo').classList.add('barbaria')};
// cada jogo: [nomeA, nomeB, vencedor (0, 1 ou null)]
function chaveHTML(fases,de){return`<div class="chave">${['Quartas','Semifinal','Final'].map((n,i)=>i<de?'':`<div><h4>${n}</h4>${(fases[i]||Array(4>>i).fill(['?','?',null])).map(([a,b,w])=>`<div class="jogo"><div class="${w===0?'v':''}">${a}</div><div class="${w===1?'v':''}">${b}</div></div>`).join('')}</div>`).join('')}</div>`}
function podio(um,dois,tres,extra,fim){const d=(n,pos,alt,cor,m)=>`<div>${m}<br>${n}<b style="height:${alt}px;background:${cor}">${pos}º</b></div>`;
 painel(`<h2>🏆 Pódio</h2><div class="podio">${d(dois,2,80,'#cfd6df','🥈')}${d(um,1,120,'#f2b632','🥇')}${d(tres,3,56,'#cd7f42','🥉')}</div>${extra}`,[['Continuar',fim,true]])}

// torneios pedidos ao mestre
const guardaChave=t=>{if(t.lutas.length<=4)(t.chave=t.chave||{})[t.lutas.length]=t.lutas};
const _av27=avancaFase;avancaFase=()=>{guardaChave(torneio());_av27();guardaChave(torneio())};
const _tt27=telaTorneio;telaTorneio=()=>{_tt27();const t=torneio();guardaChave(t);
 const f=[4,2,1].map(n=>t.chave?.[n]?.map(l=>[rot(t,l.a),rot(t,l.b),l.w===null?null:l.w===l.a?0:1]));
 $('tor').querySelector('.fila').insertAdjacentHTML('beforebegin',chaveHTML(f,CATS[t.cat].fases.length<3?1:0))};
const _en27=encerraTorneio;encerraTorneio=()=>{const t=torneio();
 for(let i=0;i<12&&t.fim===null;i++)avancaFase();
 const fi=t.chave?.[1]?.[0],sf=t.chave?.[2];if(t.fim===null||!fi||!sf)return _en27();
 const perdeu=l=>rot(t,l.w===l.a?l.b:l.a);
 podio(rot(t,t.fim),perdeu(fi),sf.map(perdeu).join('<br>'),'',_en27)};
