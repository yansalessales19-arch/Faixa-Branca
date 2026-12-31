// ===== AMIGOS =====
(()=>{
const limpo=n=>n.normalize('NFD').toLowerCase().replace(/[^a-z0-9]/g,'');
const meu=()=>quem.displayName||quem.email.split('@')[0];
let feitos=[],recebidos=[],parar=[],dono=null,aviso_='';
const aberta=()=>document.getElementById('telaAmigos');
function registra(){const k=limpo(meu());if(k)db.collection('nomes').doc(k).set({uid:quem.uid,nome:meu()}).catch(()=>{aviso_='Esse nome já é de outra pessoa. Mude seu nome em Configurações > Conta.';tela()})}
function escuta(){if(!quem||dono===quem.uid)return;parar.forEach(f=>f());dono=quem.uid;feitos=[];recebidos=[];
 const ouve=(campo,f)=>db.collection('pedidos').where(campo,'==',quem.uid).onSnapshot(s=>{f(s.docs.map(d=>({id:d.id,...d.data()})));if(aberta())tela()},()=>{aviso_='Sem permissão: confira as regras do Firebase.';if(aberta())tela()});
 parar=[ouve('de',l=>feitos=l),ouve('para',l=>recebidos=l)]}
function tela(){const e=$('lobby');e.hidden=false;const antes=document.getElementById('nomeAmigo')?.value||'';
 e.innerHTML='<h2>Amizades</h2><div class="conta" id="telaAmigos"></div>';const c=e.lastChild;
 const p=t=>{const x=document.createElement('p');x.textContent=t;c.append(x)};
 const bt=(t,f)=>{const b=document.createElement('button');b.textContent=t;b.onclick=f;c.append(b)};
 if(!quem){p('Entre na sua conta para ter amigos.');bt('Conta',()=>telaConta())}
 else{escuta();p('Seu nome: '+meu());if(aviso_)p(aviso_);
  const i=document.createElement('input');i.id='nomeAmigo';i.placeholder='Nome do amigo';i.value=antes;c.append(i);
  bt('Mandar pedido',async()=>{try{const k=limpo(i.value);const a=k&&(await db.collection('nomes').doc(k).get()).data();
    if(!a)aviso_='Não achei ninguém com esse nome.';else if(a.uid===quem.uid)aviso_='Esse é o seu nome.';
    else if([...feitos,...recebidos].some(x=>x.de===a.uid||x.para===a.uid))aviso_='Vocês já têm um pedido ou já são amigos.';
    else{await db.collection('pedidos').doc(quem.uid+'_'+a.uid).set({de:quem.uid,para:a.uid,deNome:meu(),paraNome:a.nome,ok:false});aviso_='Pedido enviado.'}}
   catch(x){console.error(x);aviso_='Não consegui enviar: '+(x.code||x.message)}tela()});
  recebidos.filter(x=>!x.ok).forEach(x=>{p(x.deNome+' quer ser seu amigo');
   bt('Aceitar',()=>db.collection('pedidos').doc(x.id).update({ok:true}));bt('Recusar',()=>db.collection('pedidos').doc(x.id).delete())});
  p('Seus amigos:');const am=[...recebidos.filter(x=>x.ok).map(x=>x.deNome),...feitos.filter(x=>x.ok).map(x=>x.paraNome)];
  am.length?am.forEach(n=>p('• '+n)):p('Nenhum ainda.');
  feitos.filter(x=>!x.ok).forEach(x=>p('Esperando '+x.paraNome+' aceitar'))}
 bt('Voltar',()=>{aviso_='';lobby()})}
const antigo=lobby;lobby=()=>{antigo();const f=$('lobby').querySelector('.fila');if(f){const b=document.createElement('button');b.textContent='Amizades';b.onclick=tela;f.append(b)}};
// espera o Firebase ligar
const t=setInterval(()=>{if(auth&&db){clearInterval(t);auth.onAuthStateChanged(u=>{if(u){registra();escuta()}else{parar.forEach(f=>f());parar=[];dono=null;feitos=[];recebidos=[]}})}},500);
})();
