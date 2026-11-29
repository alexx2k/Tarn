import React,{useEffect,useState} from 'react';
import type {Profile} from './profiles.mjs';
import type {HomePrefs} from './customisation.mjs';
import type {Prefs} from './playerPrefs.mjs';
import type {useReleaseUpdates} from './useReleaseUpdates.ts';
import {Portrait} from './ProfileGate.tsx';
import {HomePreferences,UpdatePanel} from './CustomisationSettings.tsx';
import {PlayerPreferences} from './PlayerPreferences.tsx';
import {SettingButton,SettingToggle,SettingSelect} from './SettingsControls.tsx';
import {settingsSections,type SettingsSection} from './settingsModel.mjs';

type Props={section:SettingsSection;onSection:(section:SettingsSection)=>void;profile:Profile;home:HomePrefs;onHome:(next:HomePrefs)=>void;homeNote:string;prefs:Prefs;onPrefs:(patch:Partial<Prefs>)=>void;updates:ReturnType<typeof useReleaseUpdates>;onSwitch:()=>void;onSignOut:()=>void;confirmSignOut:boolean;onAskSignOut:()=>void;onCancelSignOut:()=>void;onAddons:()=>void;onDiagnostics:()=>void;storage:string;visits:number;addonCount:number};
const speeds=[.5,.75,1,1.25,1.5,1.75,2];
function readSpeed(){try{const n=Number(localStorage.getItem('tarn.desktop.speed'));return speeds.includes(n)?n:1;}catch{return 1;}}
function readScrub(){try{return localStorage.getItem('tarn.desktop.scrubImages')!=='off';}catch{return true;}}
function DesktopPlaybackSettings(){
 const [speed,setSpeed]=useState(readSpeed),[scrub,setScrub]=useState(readScrub),[note,setNote]=useState('');
 const save=(key:string,value:string,apply:()=>void)=>{try{localStorage.setItem(key,value);apply();setNote('Saved for this device.');}catch{setNote('Could not save this device preference.');}};
 return <div className="settings-block"><h3>Desktop playback</h3><SettingSelect id="settings-speed" title="Default playback speed" description="Remembered on this device for future playback." options={speeds.map(n=>[n,n+'×'] as [number,string])} value={speed} onChange={n=>save('tarn.desktop.speed',String(n),()=>setSpeed(n))}/><SettingToggle id="settings-scrub" title="Timeline preview images" description="Generate thumbnails for compatible seekable streams. Timestamps remain available if images are unsupported." value={scrub} onChange={n=>save('tarn.desktop.scrubImages',n?'on':'off',()=>setScrub(n))}/>{note&&<p className="settings-hint muted" role="status">{note}</p>}</div>;
}
export function DesktopSettings(p:Props){
 const section=settingsSections.find(s=>s.id===p.section)||settingsSections[0];
 useEffect(()=>{document.getElementById('settings-content')?.scrollTo({top:0});},[section.id]);
 return <section className="desktop-settings" aria-labelledby="settings-title">
 <div className="settings-heading"><p className="eyebrow">MAKE TARN YOURS</p><h1 id="settings-title">Settings</h1><p>Manage your experience, one section at a time.</p></div>
 <div className="settings-layout">
 <nav className="settings-nav" aria-label="Settings sections">{settingsSections.map(s=><button key={s.id} id={'settings-section-'+s.id} type="button" data-focus className={s.id===section.id?'selected':''} aria-current={s.id===section.id?'page':undefined} onClick={()=>p.onSection(s.id)}><span>{s.label}</span>{s.id==='about'&&p.updates.release&&<i className="update-dot" aria-label="Update available"/>}<span aria-hidden="true" className="settings-chevron">›</span></button>)}</nav>
 <div id="settings-content" className="settings-content" aria-labelledby="settings-section-title"><div className="settings-content-heading"><h2 id="settings-section-title">{section.label}</h2><p>{section.description}</p></div>
 {section.id==='account'&&<><div className="settings-block profile-settings-card"><Portrait profile={p.profile}/><div><h3>{p.profile.name}</h3><p>{p.profile.mode==='local'?'Local profile · shared streaming account':'Stremio profile · linked account'}</p></div></div><div className="settings-block"><SettingButton id="settings-profiles" title="Profiles" description="Switch, create or edit your profiles." label="Manage profiles" onClick={p.onSwitch}/>{p.profile.mode==='stremio'&&<SettingButton id="sign-out" title="Linked Stremio account" description="Disconnect this account without deleting your local profile." label="Sign out" onClick={p.onAskSignOut}/>}<p className="settings-hint muted">Playback history and source memory are separate for each profile. Local profiles never send library changes to Stremio.</p></div></>}
 {section.id==='home'&&<><HomePreferences value={p.home} onChange={p.onHome}/>{p.homeNote&&<p className="settings-hint muted" role="status">{p.homeNote}</p>}</>}
 {section.id==='playback'&&<><div className="settings-block"><h3>Player behaviour</h3><PlayerPreferences prefs={p.prefs} onChange={p.onPrefs} group="playback"/></div><DesktopPlaybackSettings/></>}
 {section.id==='sources'&&<div className="settings-block"><h3>Stream selection</h3><PlayerPreferences prefs={p.prefs} onChange={p.onPrefs} group="sources"/></div>}
 {section.id==='audio'&&<div className="settings-block"><h3>Sound and language</h3><PlayerPreferences prefs={p.prefs} onChange={p.onPrefs} group="audio"/></div>}
 {section.id==='subtitles'&&<div className="settings-block"><h3>Caption preferences</h3><PlayerPreferences prefs={p.prefs} onChange={p.onPrefs} group="subtitles"/></div>}
 {section.id==='addons'&&<div className="settings-block"><h3>Library sources</h3><SettingButton id="settings-addons" title="My add-ons" description={p.addonCount+' installed · Manage the linked account’s add-ons and this profile’s catalogue layout.'} label="Manage add-ons" onClick={p.onAddons}/></div>}
 {section.id==='about'&&<UpdatePanel model={p.updates} enabled={p.home.updates} onEnabledChange={updates=>p.onHome({...p.home,updates})}/>}
 {section.id==='diagnostics'&&<div className="settings-block"><h3>Device and storage</h3><div className="settings-info"><span>Local storage</span><strong>{p.storage}</strong></div><div className="settings-info"><span>Launch count</span><strong>{p.visits}</strong></div><SettingButton id="diagnostics" title="Connection and media tests" description="Advanced troubleshooting for network and playback issues." label="Open diagnostics" onClick={p.onDiagnostics}/></div>}
 </div></div>
 {p.confirmSignOut&&<div className="settings-modal-backdrop"><section className="sign-out-confirm settings-confirm" role="dialog" aria-modal="true" aria-labelledby="settings-sign-out-title" onKeyDown={e=>{if(e.key==='Tab'){e.preventDefault();const target=e.target as HTMLElement;document.getElementById(target.id==='cancel-sign-out'?'confirm-sign-out':'cancel-sign-out')?.focus();}}}><h2 id="settings-sign-out-title">Sign out of this account?</h2><p>Your profile and local history will remain. Local profiles using this account will need it relinked.</p><div className="controls"><button type="button" id="cancel-sign-out" data-focus onClick={p.onCancelSignOut}>Cancel</button><button type="button" id="confirm-sign-out" data-focus className="primary" onClick={p.onSignOut}>Sign out</button></div></section></div>}
 </section>;
}
