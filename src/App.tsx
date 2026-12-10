import {useEffect,useState} from 'react';
import {AnimatePresence,motion} from 'framer-motion';
import {ArrowLeft,Check,Copy,Hash,RefreshCw,ShieldCheck,LockKeyhole} from 'lucide-react';
const PROMO='EURISS';
const SIGNUP_URL='https://reffpa.com/L?tag=d_5604199m_97c_&site=5604199&ad=97';
function Die({value,rolling}:{value:number;rolling:boolean}){return <motion.div className="die-shell" animate={rolling?{rotate:[0,16,-14,9,-5,0],y:[0,-9,3,-6,0]}:{rotate:0,y:0}} transition={rolling?{duration:.65,repeat:2}:{duration:.2}}><div className="die">{Array.from({length:value},(_,i)=><i key={i} className={'pip pip-'+value+'-'+i}/>)}</div></motion.div>}
export default function App(){
 const [page,setPage]=useState<'account'|'promo'|'verify'|'game'>('account'),[playerId,setPlayerId]=useState(''),[promoOk,setPromoOk]=useState(false),[balanceOk,setBalanceOk]=useState(false),[copied,setCopied]=useState(false),[d1,setD1]=useState(3),[d2,setD2]=useState(2),[seconds,setSeconds]=useState(0),[rolling,setRolling]=useState(false),[started,setStarted]=useState(false);
 const copy=async()=>{try{await navigator.clipboard.writeText(PROMO);setCopied(true);window.setTimeout(()=>setCopied(false),1600)}catch{setCopied(false)}};
 useEffect(()=>{if(page!=='game')return;const launch=()=>{setRolling(true);setStarted(true);setSeconds(5);window.setTimeout(()=>{setD1(1+Math.floor(Math.random()*6));setD2(1+Math.floor(Math.random()*6));setRolling(false)},900)};launch();const ticker=window.setInterval(launch,5000);const countdown=window.setInterval(()=>setSeconds(v=>v<=1?5:v-1),1000);return()=>{window.clearInterval(ticker);window.clearInterval(countdown)}},[page]);
 const sum=d1+d2;
 const back=()=>{if(page==='game')setPage('verify');else if(page==='verify')setPage('promo');else if(page==='promo')setPage('account');};
 return <main className="app"><header className="topbar"><div className="brand"><span className="brand-die">🎲</span><span>DICE</span></div><button className="promo" onClick={copy}>CODE PROMO : <b>{PROMO}</b><Copy size={14}/></button></header>
 {page!=='account'&&<button className="back" onClick={back}><ArrowLeft size={18}/> Retour</button>}
 <AnimatePresence mode="wait">
 {page==='account'?<motion.section key="account" className="verify-card account-card" initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}}>
 <div className="account-icon">🎲</div><h1>Vérifiez votre <span className="accent">compte</span></h1><p className="lead">Entrez votre ID joueur 1xBet pour continuer.</p>
 <label className="account-label" htmlFor="player-id">ID JOUEUR 1XBET</label><div className="player-input"><Hash size={27}/><input id="player-id" inputMode="numeric" autoComplete="off" value={playerId} onChange={e=>setPlayerId(e.target.value.replace(/[^0-9]/g,'').slice(0,24))} placeholder="Ex : 987654321" aria-label="ID joueur"/></div>
 <button className="primary account-primary" disabled={!/^\d{5,24}$/.test(playerId)} onClick={()=>setPage('promo')}>Vérifier <span>→</span></button>
 <p className="privacy"><LockKeyhole size={22}/> Cet identifiant reste sur cet appareil : il n'est ni envoyé ni enregistré.</p>
 {copied&&<p className="toast">Code EURISS copié !</p>}
 </motion.section>:page==='promo'?<motion.section key="promo" className="verify-card promo-card" initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}}>
 <div className="warning-icon">⚠️</div><h1>Attention importante</h1>
 <div className="warning-box"><p>Ce bot fonctionne uniquement avec le code promo <b>{PROMO}</b>.</p><p>Si vous n’êtes pas encore inscrit avec ce code, copiez-le et utilisez-le lors de votre inscription :</p><a className="signup-button" href={SIGNUP_URL} target="_blank" rel="noopener noreferrer">🔗 S’inscrire avec le code {PROMO}</a></div>
 <label className={'condition promo-confirm '+(promoOk?'selected':'')}><input type="checkbox" checked={promoOk} onChange={e=>setPromoOk(e.target.checked)}/><span className="fake-check"><Check size={18}/></span><span><strong>Déjà fait</strong><small>J’ai bien mon compte avec le code {PROMO}</small></span></label>
 <button className="primary" disabled={!promoOk} onClick={()=>setPage('verify')}>Continuer <span>→</span></button>
 {copied&&<p className="toast">Code EURISS copié !</p>}
 </motion.section>:page==='verify'?<motion.section key="verify" className="verify-card" initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}}><div className="success-icon"><Check size={34}/></div><h1>Encore une petite étape</h1><p className="lead">Confirmez les deux conditions pour continuer.</p>
 <label className={'condition '+(promoOk?'selected':'')}><input type="checkbox" checked={promoOk} onChange={e=>setPromoOk(e.target.checked)}/><span className="fake-check"><Check size={18}/></span><span><strong>Vous êtes-vous inscrit avec notre code promo ?</strong><small>Code promo : <b>{PROMO}</b> <button type="button" className="copy-inline" onClick={e=>{e.preventDefault();copy()}} aria-label="Copier le code"><Copy size={14}/></button></small></span></label>
 <label className={'condition '+(balanceOk?'selected':'')}><input type="checkbox" checked={balanceOk} onChange={e=>setBalanceOk(e.target.checked)}/><span className="fake-check"><Check size={18}/></span><span><strong>Disposez-vous d'au moins 5 000 FCFA sur votre compte ?</strong><small>Solde minimum indicatif : <b>5 000 FCFA</b></small></span></label>
 <button className="primary" disabled={!promoOk||!balanceOk} onClick={()=>{setPage('game');setStarted(false)}}>Continuer <span>→</span></button>{copied&&<p className="toast">Code EURISS copié !</p>}</motion.section>:<motion.section key="game" className="game-wrap" initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}}><div className="eyebrow">DICE PREDICTION</div><h1 className="game-title">under and over 7 prediction 🎲</h1><div className="game-card"><div className="dice-row"><div className="gold-ring"><Die value={d1} rolling={rolling}/></div><div className="gold-ring"><Die value={d2} rolling={rolling}/></div></div>
 <div className="timer"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50" className="track"/><circle cx="60" cy="60" r="50" className="progress" style={{strokeDashoffset:started?314-(seconds/5)*314:314}}/></svg><div className="timer-text">{rolling?seconds:started?'✓':'—'}<small>{rolling?'SECONDES':'TERMINÉ'}</small></div></div><div className="result">Résultat : {rolling?'…':sum}</div><div className="outcome">{!rolling&&started?(sum<7?"UNDER 7":sum>7?"OVER 7":"ÉGAL À 7"):""}</div></div></motion.section>}
 </AnimatePresence></main>
}