import {useEffect,useRef,useState} from 'react';
import {availableUpdate,Release,RELEASES_API,APP_VERSION} from './customisation.mjs';
import {jsonRequest} from './stremio.ts';
const INTERVAL=60*60*1000;
const RETRY_INTERVAL=15*60*1000;
let cached:Release|null=null,lastSuccess=0,lastAttempt=0,installedVersion=APP_VERSION;
export function useReleaseUpdates(enabled:boolean){
 const [release,setRelease]=useState<Release|null>(cached),[status,setStatus]=useState(lastSuccess?(cached?'Tarn Desktop '+cached.version+' is available.':'Tarn Desktop is up to date.'):'Not checked yet.'),[busy,setBusy]=useState(false);
 const [checkedAt,setCheckedAt]=useState(lastSuccess),[installed,setInstalled]=useState(installedVersion);
 const [installation,setInstallation]=useState<{stage:string;percent:number;message:string}>({stage:'idle',percent:0,message:''});
 const [installing,setInstalling]=useState(false);const installingRef=useRef(false);
 useEffect(()=>window.tarnDesktop?.onUpdateProgress(setInstallation),[]);
 const install=async()=>{if(!release||!window.tarnDesktop||installingRef.current)return;installingRef.current=true;setInstalling(true);setInstallation({stage:'checking',percent:0,message:'Preparing update…'});try{const result=await window.tarnDesktop.installUpdate(release.version);if(!result.ok)setInstallation(old=>({...old,stage:old.stage==='error'?'error':'idle',message:result.message}));}catch{setInstallation({stage:'error',percent:0,message:'Could not start updater. Download from GitHub instead.'});}finally{installingRef.current=false;setInstalling(false);}};
 const active=useRef<AbortController|null>(null),alive=useRef(true);
 const check=async(force=false)=>{
  if(active.current||!alive.current||!force&&(!enabled||(Date.now()-lastSuccess<INTERVAL||Date.now()-lastAttempt<RETRY_INTERVAL)))return;
  const c=new AbortController();lastAttempt=Date.now();active.current=c;setBusy(true);setStatus('Checking GitHub releases…');
  try{
   let found:Release|null,version=APP_VERSION,at=Date.now();
   if(window.tarnDesktop?.checkUpdate){const result=await window.tarnDesktop.checkUpdate();found=result.release;version=result.installedVersion;at=result.checkedAt;}
   else{const raw=await jsonRequest(RELEASES_API,{},c.signal);if(!Array.isArray(raw))throw Error('Invalid release response');found=availableUpdate(raw);at=Date.now();}
   if(c.signal.aborted)return;lastSuccess=at;installedVersion=version;cached=found;setRelease(found);setInstalled(version);setCheckedAt(at);setStatus(found?'Tarn Desktop '+found.version+' is available.':'Tarn Desktop is up to date.');
  }catch(e){if(!c.signal.aborted)setStatus('Could not check for updates. '+(e instanceof Error?e.message:'Please try again.'));}

  finally{if(active.current===c)active.current=null;if(alive.current&&!c.signal.aborted)setBusy(false);}
 };
 useEffect(()=>{alive.current=true;return()=>{alive.current=false;active.current?.abort();active.current=null;};},[]);
 useEffect(()=>{if(!enabled)return;void check();const id=window.setInterval(()=>void check(),INTERVAL);const visible=()=>{if(document.visibilityState!=='hidden')void check();};document.addEventListener('visibilitychange',visible);window.addEventListener('focus',visible);return()=>{window.clearInterval(id);document.removeEventListener('visibilitychange',visible);window.removeEventListener('focus',visible);};},[enabled]);
 return {release,status,busy,checkedAt,installedVersion:installed,check:()=>check(true),install,installation,installing,canInstall:!!window.tarnDesktop};
}
