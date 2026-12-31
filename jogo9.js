
// o adversário usa o repertório dele (não só o que você desbloqueou) e ataca quando pode finalizar
const _opRival=opcoes;opcoes=q=>q?M[pos=='pe'?'pe':pos+(topo==q?1:0)]:_opRival(q);
function escolheRival(l){const r=duel?duel.r:1,subs=l.filter(m=>m.sub),mata=subs.find(m=>m.n=='Mata-leão');
 if(mata&&Math.random()<(r>=5?1:r>=3?.8:.55))return mata;
 if(subs.length&&Math.random()<(r>=5?.75:r>=3?.55:.3))return subs[Math.random()*subs.length|0];
 const resto=l.filter(m=>!m.sub&&!(r>=5&&m.n=='Soltar e levantar'));const u=resto.length?resto:l;return u[Math.random()*u.length|0]}
// 10 pontos encerram a luta
const META=10;
const _paMeta=passa;passa=q=>{if(!vivo||st[q].pts<META)return _paMeta(q);const g=q==0;
 if(hist)return fimHist(g);
 if(duel){registra(g);grava();duel=null}vivo=false;const b=$('baixo');b.innerHTML=`<h1>${st[q].n} venceu por ${st[q].pts} pontos!</h1><button class="go">Voltar ao lobby</button>`;
 b.querySelector('button').onclick=()=>{b.innerHTML='';$('hud').hidden=true;$('lobby').hidden=false}};
