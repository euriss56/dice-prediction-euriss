import {useEffect,useState} from 'react';
import {AnimatePresence,motion} from 'framer-motion';
import {ArrowLeft,Check,Copy,Hash,LockKeyhole,ShieldCheck} from 'lucide-react';

const PROMO='EURISS';
const SIGNUP_URL='https://reffpa.com/L?tag=d_5604199m_97c_&site=5604199&ad=97';

type Page='account'|'checking'|'promo'|'verify'|'sync'|'game';
type Rotation={x:number;y:number;z:number};
function topFaceRotation(value:number):Rotation{
  // Faces du cube : avant=1, arrière=6, droite=2, gauche=5, dessus=3, dessous=4.
  // La rotation place la valeur tirée face à la caméra.
  switch(value){
    case 1:return {x:0,y:0,z:0};
    case 2:return {x:0,y:-90,z:0};
    case 3:return {x:-90,y:0,z:0};
    case 4:return {x:90,y:0,z:0};
    case 5:return {x:0,y:90,z:0};
    case 6:return {x:0,y:180,z:0};
    default:return {x:0,y:0,z:0};
  }
}
function Die({value,rolling,delay=0}:{value:number;rolling:boolean;delay?:number}){
  const target=topFaceRotation(value);
  const face=(n:number,side:string)=><div className={'cube-face '+side}>{Array.from({length:n},(_,i)=><i key={i} className={'pip pip-'+n+'-'+i}/>)}</div>;
  const end={rotateX:target.x,rotateY:target.y,rotateZ:target.z};
  const animation=rolling?{
    rotateX:[target.x,target.x+360,target.x+900,target.x+1440],
    rotateY:[target.y,target.y-270,target.y-810,target.y-1260],
    rotateZ:[target.z,target.z+90,target.z+180,target.z],
    y:[0,-24,8,-4,0],scale:[1,1.07,.98,1.02,1]
  }:{...end,y:0,scale:1};
  return <div className="die-shell"><motion.div className="die-cube" initial={end} animate={animation} transition={rolling?{duration:1.15,delay,ease:[.16,.72,.2,1]}:{duration:.32,ease:"easeOut"}}>{face(1,'face-front')}{face(6,'face-back')}{face(2,'face-right')}{face(5,'face-left')}{face(3,'face-top')}{face(4,'face-bottom')}</motion.div></div>;
}

export default function App(){
  const [page,setPage]=useState<Page>('account');
  const [playerId,setPlayerId]=useState('');
  const [promoOk,setPromoOk]=useState(false);
  const [balanceOk,setBalanceOk]=useState(false);
  const [copied,setCopied]=useState(false);
  const [d1,setD1]=useState(3),[d2,setD2]=useState(5);
  const [seconds,setSeconds]=useState(5);
  const [rolling,setRolling]=useState(false);

  const copy=async()=>{try{await navigator.clipboard.writeText(PROMO);setCopied(true);window.setTimeout(()=>setCopied(false),1600)}catch{setCopied(false)}};
  useEffect(()=>{if(page!=='checking'&&page!=='sync')return;const next=window.setTimeout(()=>setPage(page==='checking'?'promo':'game'),1300);return()=>window.clearTimeout(next)},[page]);
  useEffect(()=>{
    if(page!=='game')return;
    let settle: number|undefined;
    const launch=()=>{setD1(1+Math.floor(Math.random()*6));setD2(1+Math.floor(Math.random()*6));setRolling(true);if(settle)window.clearTimeout(settle);settle=window.setTimeout(()=>setRolling(false),1250)};
    setSeconds(5);launch();
    const ticker=window.setInterval(()=>setSeconds(current=>{
      if(current<=1){launch();return 5}
      return current-1;
    }),1000);
    return()=>{window.clearInterval(ticker);if(settle)window.clearTimeout(settle)};
  },[page]);

  const sum=d1+d2;
  const back=()=>{if(page==='game')setPage('verify');else if(page==='verify')setPage('promo');else if(page==='promo')setPage('account');else if(page==='checking')setPage('account');};
  return <main className="app">
    <header className="topbar"><div className="brand"><span className="brand-die">🎲</span><span>DICE PREDICTION</span></div><button className="promo" onClick={copy}>CODE PROMO : <b>{PROMO}</b><Copy size={14}/></button></header>
    {page!=='account'&&page!=='checking'&&page!=='sync'&&<button className="back" onClick={back}><ArrowLeft size={18}/> Retour</button>}
    <AnimatePresence mode="wait">
      {page==='account'?<motion.section key="account" className="verify-card account-card" initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}}>
        <div className="account-icon">🎲</div><h1>Accédez à votre <span className="accent">espace</span></h1><p className="lead">Entrez votre identifiant joueur pour continuer.</p>
        <label className="account-label" htmlFor="player-id">ID JOUEUR</label><div className="player-input"><Hash size={27}/><input id="player-id" inputMode="numeric" autoComplete="off" value={playerId} onChange={e=>setPlayerId(e.target.value.replace(/[^0-9]/g,'').slice(0,24))} placeholder="Ex : 987654321" aria-label="ID joueur"/></div>
        <button className="primary account-primary" disabled={!/^\d{5,24}$/.test(playerId)} onClick={()=>setPage('checking')}>Vérifier <span>→</span></button>
        <p className="privacy"><LockKeyhole size={18}/> L'identifiant est utilisé uniquement dans cette interface.</p>
        {copied&&<p className="toast">Code EURISS copié !</p>}
      </motion.section>:page==='checking'||page==='sync'?<motion.section key={page} className="verify-card loading-card" initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}}>
        <div className="loader-ring"><span/></div><h1>{page==='checking'?'Vérification en cours…':'Synchronisation en cours…'}</h1><p className="lead">{page==='checking'?'Vérification du format de votre identifiant.':'Préparation de votre interface de dés.'}</p>
        <div className="loading-track"><span/></div>
      </motion.section>:page==='promo'?<motion.section key="promo" className="verify-card promo-card" initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}}>
        <div className="warning-icon">⚠️</div><h1>Attention importante</h1>
        <div className="warning-box"><p>Utilisez le code promo <b>{PROMO}</b> lors de votre inscription.</p><p>Si vous ne possédez pas encore de compte avec ce code, inscrivez-vous ici :</p><a className="signup-button" href={SIGNUP_URL} target="_blank" rel="noopener noreferrer">S'inscrire avec le code {PROMO} ↗</a></div>
        <label className={'condition promo-confirm '+(promoOk?'selected':'')}><input type="checkbox" checked={promoOk} onChange={e=>setPromoOk(e.target.checked)}/><span className="fake-check"><Check size={18}/></span><span><strong>J'ai effectué cette étape</strong><small>Mon compte utilise le code {PROMO}</small></span></label>
        <button className="primary" disabled={!promoOk} onClick={()=>setPage('verify')}>Continuer <span>→</span></button>
        {copied&&<p className="toast">Code EURISS copié !</p>}
      </motion.section>:page==='verify'?<motion.section key="verify" className="verify-card" initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}}>
        <div className="success-icon"><ShieldCheck size={34}/></div><h1>Confirmation</h1><p className="lead">Vérifiez les informations avant de continuer.</p>
        <label className={'condition '+(promoOk?'selected':'')}><input type="checkbox" checked={promoOk} onChange={e=>setPromoOk(e.target.checked)}/><span className="fake-check"><Check size={18}/></span><span><strong>Inscription avec le code promo</strong><small>Code promo : <b>{PROMO}</b> <button type="button" className="copy-inline" onClick={e=>{e.preventDefault();copy()}} aria-label="Copier le code"><Copy size={14}/></button></small></span></label>
        <label className={'condition '+(balanceOk?'selected':'')}><input type="checkbox" checked={balanceOk} onChange={e=>setBalanceOk(e.target.checked)}/><span className="fake-check"><Check size={18}/></span><span><strong>Solde disponible d'au moins 5 000 FCFA</strong><small>Montant minimum indicatif recommandé.</small></span></label>
        <button className="primary" disabled={!promoOk||!balanceOk} onClick={()=>setPage('sync')}>Continuer <span>→</span></button>{copied&&<p className="toast">Code EURISS copié !</p>}
      </motion.section>:<motion.section key="game" className="game-wrap" initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}}>
        <div className="eyebrow">DICE PREDICTION</div><h1 className="game-title">UNDER AND OVER 7 <span>·</span> <b>EURISS</b></h1>
        <div className="game-card"><div className="dice-row"><div className="gold-ring"><Die value={d1} rolling={rolling}/></div><div className="gold-ring"><Die value={d2} rolling={rolling} delay={.12}/></div></div>
          <div className="timer"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50" className="track"/><circle cx="60" cy="60" r="50" className="progress" style={{strokeDashoffset:314-(seconds/5)*314}}/></svg><div className="timer-text">{seconds}<small>SECONDES</small></div></div>
          <div className="result">Résultat : {rolling?'…':sum}</div><div className="dice-equation">{rolling?'Calcul en cours…':`Dé 1 (${d1}) + Dé 2 (${d2}) = ${sum}`}</div><div className={'outcome '+(!rolling?'visible':'')}>{!rolling?(sum<7?'MOINS DE 7':sum>7?'PLUS DE 7':'ÉGAL À 7'):'LANCEMENT…'}</div>
          <div className="game-promo">CODE PROMO <b>{PROMO}</b></div>
        </div>
      </motion.section>}
    </AnimatePresence>
  </main>;
}
