
// ===== CONTA (Firebase) =====
// Cole aqui o código do seu projeto: Firebase > Configurações > Seus apps (web)
const FIREBASE_CONFIG={apiKey:'AIzaSyC7BGRyUGueZCOL0FA5WZli9E3mU4ewBbw',authDomain:'faixa-branca.firebaseapp.com',projectId:'faixa-branca',storageBucket:'faixa-branca.firebasestorage.app',messagingSenderId:'49354941407',appId:'1:49354941407:web:25655cf603276d8c571a6a'};
let auth=null,db=null,quem=null,espera=null,pronto_conta=false,aviso='',erroFirebaseCarregamento='';
const doc_=()=>db.collection('saves').doc(quem.uid);
function local(){const o={};for(let i=1;i<=5;i++){const d=ler(i);if(d)o['s'+i]=JSON.stringify(d)}if(pais)o.pais=pais;return o}
function envia(){if(quem&&pronto_conta)doc_().set(local()).catch(()=>{aviso='Não consegui salvar na nuvem.'})}
window.nuvem=()=>{clearTimeout(espera);espera=setTimeout(envia,1500)};
async function baixa(){const nova=(await doc_().get({source:'server'})).data()||{};
 if(PAISES[nova.pais]&&nova.pais!==pais){const muda=idiomaDe(nova.pais)!=IDIOMA;setPais(nova.pais);if(muda)setTimeout(()=>location.reload(),300)}
 let antes=null;try{antes=localStorage.getItem('fb_uid')}catch(e){}
 const outra=antes&&antes!==quem.uid,vale=d=>d&&(d.hist||d.nivel>1);
 for(let i=1;i<=5;i++){const n=nova['s'+i]&&JSON.parse(nova['s'+i]),l=outra?null:ler(i);
  const d=vale(n)&&(!vale(l)||(n.t||0)>(l.t||0))?n:l;
  if(d){memoria[i]=JSON.stringify(d);try{localStorage.setItem(chave(i),memoria[i])}catch(e){}}
  else{delete memoria[i];try{localStorage.removeItem(chave(i))}catch(e){}}}
 try{localStorage.setItem('fb_uid',quem.uid)}catch(e){}
 zera(ler(slot));pronto_conta=true;envia()}
const ERROS={'auth/invalid-email':'E-mail inválido.','auth/weak-password':'A senha precisa de pelo menos 6 caracteres.','auth/email-already-in-use':'Esse e-mail já tem conta.','auth/invalid-credential':'E-mail ou senha errados.','auth/wrong-password':'E-mail ou senha errados.','auth/user-not-found':'E-mail ou senha errados.','auth/too-many-requests':'Muitas tentativas. Espere um pouco.','auth/network-request-failed':'Falha de conexão. Verifique a internet e tente novamente.','auth/operation-not-allowed':'O login por e-mail e senha não está ativado no Firebase.','auth/invalid-api-key':'A chave de configuração do Firebase é inválida.','auth/unauthorized-domain':'O endereço de origem não está autorizado no Firebase.','auth/web-storage-unsupported':'O navegador não permitiu o armazenamento necessário para a autenticação.','auth/internal-error':'O Firebase encontrou um erro interno. Tente novamente.'};
function telaConta(msg=''){const e=$('lobby');
 e.innerHTML='<h2>Conta</h2><div class="conta" id="telaDaConta"></div>';const c=e.lastChild;
 const p=t=>{const x=document.createElement('p');x.textContent=t;c.append(x);return x};
 const bt=(t,f)=>{const b=document.createElement('button');b.textContent=t;b.onclick=f;c.append(b);return b};
 const erro=x=>{console.error('Erro no Firebase Authentication:',x);telaConta((ERROS[x.code]||'Algo deu errado. Código: '+(x.code||'desconhecido')+'.')+(x.code&&ERROS[x.code]?' ('+x.code+')':''))};
 if(quem){p('Conectado: '+(quem.displayName||quem.email.split('@')[0]));if(msg||aviso)p(msg||aviso);
  const campo=(ph,t)=>{const x=document.createElement('input');x.placeholder=ph;x.type=t;x.maxLength=40;c.append(x);return x};
  const nome=campo('Novo nome','text');bt('Mudar nome',()=>{const n=nome.value.trim();if(!n)return telaConta('Digite o novo nome.');quem.updateProfile({displayName:n}).then(()=>telaConta('Nome trocado.'),erro)});
  const atual=campo('Senha atual','password'),nova=campo('Nova senha (6 ou mais)','password');
  bt('Mudar senha',()=>quem.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(quem.email,atual.value)).then(()=>quem.updatePassword(nova.value)).then(()=>telaConta('Senha trocada.'),erro));
  if(!pronto_conta)bt('Sincronizar',()=>baixa().then(()=>telaConta('Progresso sincronizado.'),erro));
  bt('Sair da conta',()=>auth.signOut().then(()=>telaConta()))}
 else{const em=document.createElement('input'),se=document.createElement('input');
  em.placeholder='E-mail';em.autocomplete='email';em.autocapitalize='none';em.value=telaConta.nome||'';se.type='password';se.placeholder='Senha (6 ou mais)';c.append(em,se);
  const conta=()=>{const t=telaConta.nome=em.value.trim();return t.includes('@')?t:t.normalize('NFD').toLowerCase().replace(/[^a-z0-9]/g,'')+'@jogador.example.com'};
  const vai=f=>{const m=conta();if(!auth)return telaConta(erroFirebaseCarregamento||'Firebase ainda não carregou. Verifique a internet e tente novamente.');if(!se.value)return telaConta('Digite sua senha.');f(m,se.value).catch(erro)};
  if(msg)p(msg);else if(!auth)p(erroFirebaseCarregamento|| (FIREBASE_CONFIG.apiKey?'Conectando ao Firebase...':'A conta online ainda não está ligada. Toque em Voltar.'));
  const statusLogin=p(msg||'');
  const botaoEntrar=bt('Entrar',()=>{statusLogin.textContent='O clique foi recebido. Verificando conexão com o Firebase...';botaoEntrar.disabled=true;const m=conta();if(!m.includes('@')){statusLogin.textContent='Digite um e-mail válido.';botaoEntrar.disabled=false;return}if(!se.value){statusLogin.textContent='Digite sua senha.';botaoEntrar.disabled=false;return}if(!auth){statusLogin.textContent=erroFirebaseCarregamento||'Firebase ainda não carregou. Verifique a internet.';botaoEntrar.disabled=false;return}const demora=setTimeout(()=>{statusLogin.textContent='O Firebase não respondeu em 15 segundos. Feche o jogo, abra de novo no Chrome ou Safari e tente outra vez.';botaoEntrar.disabled=false},15000);auth.signInWithEmailAndPassword(m,se.value).finally(()=>clearTimeout(demora)).then(cred=>{quem=cred.user;statusLogin.textContent='Login aceito! Carregando sua conta...';setTimeout(()=>telaConta('Login realizado. Sincronizando progresso...'),300)}).catch(x=>{console.error('Falha no botão Entrar:',x);const cod=x&&x.code?x.code:'sem-codigo';statusLogin.textContent='O Firebase respondeu com erro: '+cod+' — '+(ERROS[cod]||x.message||'erro não identificado');botaoEntrar.disabled=false})});
  bt('Criar conta',()=>{if(!em.value.includes('@'))return telaConta('Para criar a conta, digite um e-mail de verdade.');vai((m,s)=>{try{localStorage.removeItem('fb_uid')}catch(e){}return auth.createUserWithEmailAndPassword(m,s)})});
  bt('Esqueci a senha',()=>{if(!em.value.includes('@'))return telaConta('Digite o e-mail da conta e toque de novo.');vai(m=>auth.sendPasswordResetEmail(m).then(()=>telaConta('Se esse e-mail tiver conta, chegará um link para trocar a senha. Veja também o spam.')))})}
 bt('Voltar',telaConfig)}
const _lbConta=lobby;lobby=()=>{_lbConta();const f=$('lobby').querySelector('.fila');if(f){const b=document.createElement('button');b.textContent='Configurações';b.onclick=()=>telaConfig();f.append(b)}};
function aplicaGraf(){const q=GRAF[graf][2];sol.castShadow=q>0;if(q&&sol.shadow.mapSize.x!==q){sol.shadow.mapSize.set(q,q);sol.shadow.map?.dispose();sol.shadow.map=null}size()}
aplicaGraf();
function telaConfig(){const e=$('lobby');e.innerHTML='<h2>Configurações</h2><div class="conta"></div>';const c=e.lastChild;
 const titulo_=t=>{const x=document.createElement('p');x.textContent=t;c.append(x)};
 const linha=(itens,sel,clic)=>{const f=document.createElement('div');f.className='fila';f.id='op'+c.children.length;itens.forEach((t,i)=>{const b=document.createElement('button');b.textContent=t;if(i==sel)b.className='sel';b.onclick=()=>{clic(i);telaConfig()};f.append(b)});c.append(f)};
 titulo_('Gráficos');linha(GRAF.map(g=>g[0]),graf,i=>{graf=i;try{localStorage.setItem('fb_graf',i)}catch(x){}aplicaGraf()});
 titulo_('Dificuldade da luta rápida');linha(['Fácil','Médio','Difícil'],save.difR??save.dif,i=>{save.difR=i;grava()});
 const bt=(t,f)=>{const b=document.createElement('button');b.textContent=t;b.onclick=f;c.append(b)};
 bt('Conta',()=>telaConta());bt('Voltar',lobby)}
if(FIREBASE_CONFIG.apiKey){const carrega=n=>new Promise((ok,no)=>{const x=document.createElement('script');x.src=`https://www.gstatic.com/firebasejs/10.12.2/firebase-${n}-compat.js`;x.onload=ok;x.onerror=()=>no(new Error('Não foi possível carregar o módulo Firebase: '+n));document.head.append(x)});
 if(matchMedia('(pointer:coarse)').matches){try{Object.defineProperty(window,'indexedDB',{value:undefined,configurable:true})}catch(e){}}
 carrega('app').then(()=>Promise.all([carrega('auth'),carrega('firestore')])).then(()=>{firebase.initializeApp(FIREBASE_CONFIG);auth=firebase.auth();auth.languageCode='pt-BR';db=firebase.firestore();db.settings({experimentalAutoDetectLongPolling:true,merge:true});
  auth.onAuthStateChanged(async u=>{quem=u;pronto_conta=false;aviso='';if(!u){if($('telaDaConta'))telaConta();return}
   try{await baixa();aviso='Progresso sincronizado.'}catch(e){console.error('Erro ao sincronizar progresso:',e);aviso='Login realizado, mas não consegui sincronizar o progresso. Verifique a conexão.'}
   if($('lobby').hidden)return;if($('telaDaConta'))telaConta(aviso);else if(modo=='lobby'&&$('lobby').querySelector('input[maxlength="16"]'))lobby()})}).catch(e=>{console.error('Falha ao iniciar Firebase:',e);erroFirebaseCarregamento='Não consegui carregar o Firebase neste navegador. Confira a internet e tente abrir o arquivo novamente. Detalhe: '+(e.message||'falha ao carregar os scripts');if($('telaDaConta'))telaConta(erroFirebaseCarregamento)})}
