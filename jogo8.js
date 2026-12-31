
const CABELO_NOME={'Tuca':'black','Lia':'longo','Nina':'coque','Davi':'topete','Bruno':'raspado','Ana':'dreads','Instrutor Léo':'moicano','Professora Rê (marrom)':'longo','Mestre Nando':'social','Grão-Mestre Ari':'raspado','Rafa':'americano','Mika':'coque','João':'volumoso','Luna':'longo','Pedro':'social','Breno':'black','Sofia':'dreads'};
const cabeloDe=n=>CABELO_NOME[n]||VARIADOS[[...n].reduce((t,c)=>t+c.charCodeAt(0),0)%VARIADOS.length];
const _lutaCab=luta;luta=(n,h,cor)=>{_lutaCab(n,h,cor);bon[1].corte=cabeloDe(n);bon[1].bigode=bon[1].barba=false};
const _ltCab=lutaTorneio;lutaTorneio=()=>{_ltCab();bon[1].corte=cabeloDe(st[1].n)};
povo.forEach((m,i)=>m.b.corte=cabeloDe(NOMES_RUA[i]));
