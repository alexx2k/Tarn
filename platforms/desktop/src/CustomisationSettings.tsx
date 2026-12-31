import React,{useEffect,useState} from 'react';
import QRCode from 'qrcode';
import {UpdateAction} from './UpdateAction.tsx';
import {HomePrefs,changeTab,visibleTabs,homeDefaults,APP_ID,RELEASES_URL} from './customisation.mjs';
import type {useReleaseUpdates} from './useReleaseUpdates.ts';
import {SettingSelect,SettingToggle,SettingButton} from './SettingsControls.tsx';
import {tabLabel,resetAppearance} from './settingsModel.mjs';
const PLATFORM=window.tarnDesktop?.platform==='linux'?'Linux':'Windows';
const btn=(id:string,label:string,click:()=>void,disabled=false)=><button type="button" data-focus id={id} disabled={disabled} onClick={click}>{label}</button>;
export function HomePreferences({value,onChange}:{value:HomePrefs;onChange:(next:HomePrefs)=>void}){
 const patch=(p:Partial<HomePrefs>)=>onChange({...value,...p});
 return <section className="home-preferences">
 <div className="settings-block"><h3>Home screen</h3>
 <SettingSelect id="home-start" title="Startup tab" description="Choose which page opens after selecting a profile." options={visibleTabs(value).map(t=>[t,tabLabel(t)] as [string,string])} value={value.start} onChange={start=>patch({start})}/>
 <SettingToggle id="home-featured" title="Featured artwork" description="Show the cinematic featured title on Home." value={value.featured} onChange={featured=>patch({featured})}/>
 <SettingToggle id="home-blur" title="Spoiler protection" description="Blur thumbnails for unwatched episodes." value={value.blurThumbnails} onChange={blurThumbnails=>patch({blurThumbnails})}/>
 </div>
 <div className="settings-block"><h3>Navigation tabs</h3><p className="settings-hint muted">Home and Search are always available. Reorder or hide the other tabs without removing their catalogues.</p>
 {value.order.map((t,i)=><div className="settings-tab-row" key={t}><div><strong>{tabLabel(t)}</strong><span>{value.hidden.includes(t)?'Hidden':'Visible'}</span></div><div className="settings-tab-actions"><button type="button" id={'home-tab-toggle-'+i} data-focus aria-label={(value.hidden.includes(t)?'Show ':'Hide ')+tabLabel(t)} onClick={()=>onChange(changeTab(value,t,'toggle'))}>{value.hidden.includes(t)?'Show':'Hide'}</button><button type="button" id={'home-tab-up-'+i} data-focus disabled={i===0} aria-label={'Move '+tabLabel(t)+' up'} onClick={()=>onChange(changeTab(value,t,'move',-1))}>↑</button><button type="button" id={'home-tab-down-'+i} data-focus disabled={i===value.order.length-1} aria-label={'Move '+tabLabel(t)+' down'} onClick={()=>onChange(changeTab(value,t,'move',1))}>↓</button></div></div>)}
 </div><div className="settings-block"><SettingButton id="home-reset" title="Reset appearance" description="Restore the default Home and navigation layout. Update preferences are not changed." label="Restore defaults" onClick={()=>onChange(resetAppearance(homeDefaults,value))}/></div>
 </section>;
}
export function UpdatePanel({model,enabled,onEnabledChange}:{model:ReturnType<typeof useReleaseUpdates>;enabled:boolean;onEnabledChange:(enabled:boolean)=>void}){
 const [qrOpen,setQrOpen]=useState(false),[qr,setQr]=useState('');
 const link=model.release?.page||RELEASES_URL;
 useEffect(()=>{if(!qrOpen)return;let active=true;setQr('');QRCode.toDataURL(link,{width:280,margin:3,errorCorrectionLevel:'M'}).then(data=>{if(active)setQr(data);}).catch(()=>{});return()=>{active=false;};},[qrOpen,link]);
 return <section className="desktop-about">
 <div className="settings-block version-block"><div className="version-brand"><img src="assets/lockup.svg" alt="Tarn"/><span>{model.installedVersion.includes('-dev.')?'Preview':'Stable'}</span></div><h3>Version {model.installedVersion}</h3><p className="muted">{APP_ID} · {PLATFORM} x64</p></div>
 <div className="settings-block"><h3>Software updates</h3>
 <SettingToggle id="home-updates" title="Automatic update notifications" description="Check on startup and periodically while Tarn is open. Only notify when a newer compatible release is available." value={enabled} onChange={onEnabledChange}/>
 <SettingButton id="update-check" title="Check for updates" description={model.checkedAt?'Last successful check: '+new Date(model.checkedAt).toLocaleString():'No successful update check yet.'} label={model.busy?'Checking…':'Check now'} onClick={()=>void model.check()} disabled={model.busy}/>
 <p className={'update-check-status'+(model.release?' has-update':'')} role="status" aria-live="polite">{model.status}</p>
 {model.release&&<div className="settings-update-available"><strong>Version {model.release.version} is available</strong><p>Install the official {PLATFORM} package when you are ready.</p><UpdateAction model={model}/></div>}
 <p className="settings-hint muted">Preview installations receive newer previews and stable desktop releases. Stable installations ignore previews. Installation requires confirmation.</p></div>
 <div className="settings-block"><h3>Release information</h3><div className="settings-links"><a href={link} target="_blank" rel="noreferrer">GitHub releases ↗</a>{btn('update-qr',qrOpen?'Hide release QR':'View releases on phone',()=>setQrOpen(!qrOpen))}</div>
 {qrOpen&&<div className="update-qr">{qr&&<img src={qr} alt="GitHub release page QR code"/>}<p>{link}</p></div>}
 </div></section>;
}
