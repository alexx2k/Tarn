import React from 'react';
import {Prefs,colors} from './playerPrefs.mjs';
import {SettingSelect,SettingToggle,SettingRow} from './SettingsControls.tsx';
import type {SettingsSection} from './settingsModel.mjs';
const languages:[string,string][]=[['auto','Automatic (prefer English)'],['en','English'],['es','Spanish'],['fr','French'],['de','German'],['it','Italian'],['pt','Portuguese'],['ja','Japanese'],['ko','Korean'],['zh','Chinese'],['ru','Russian'],['ar','Arabic'],['hi','Hindi'],['pl','Polish'],['nl','Dutch'],['tr','Turkish']];
const otherLanguages:[string,string][]=[['off','Off'],...languages.slice(1)];
export type PreferenceGroup=Extract<SettingsSection,'playback'|'sources'|'audio'|'subtitles'>;
export function PlayerPreferences({prefs,onChange,inPlayer=false,group}:{prefs:Prefs;onChange:(patch:Partial<Prefs>)=>void;inPlayer?:boolean;group?:PreferenceGroup}){
 const compact=!!group,show=(g:PreferenceGroup)=>!group||group===g;
 // The in-player variant retains its original quick-access buttons; the full Settings page uses native selects and switches.
 const row=<K extends keyof Prefs,>(name:string,label:string,key:K,options:[Prefs[K],string][],description?:string)=>{
  const current=prefs[key],id='pref-'+name,change=(v:Prefs[K])=>onChange({[key]:v} as Partial<Prefs>);
  if(compact){
   if(typeof current==='boolean')return <SettingToggle id={id} title={label} description={description} value={current} onChange={v=>change(v as Prefs[K])}/>;
   return <SettingSelect id={id} title={label} description={description} value={current as string|number} options={options as [string|number,string][]} onChange={v=>change(v as Prefs[K])}/>;
  }
  return <div className="pref-row"><h3>{label}</h3><div className="filter-strip">{options.map(([v,t],i)=><button key={String(v)} id={id+'-'+i} data-focus type="button" className={v===current?'filter-active':''} aria-pressed={v===current} onClick={()=>change(v)}>{t}</button>)}</div></div>;
 };
 const timing=<div className="controls subtitle-timing">{([['Earlier',-.25],['Later',.25],['Reset',0]] as const).map(([label,delta],i)=><button type="button" data-focus key={i} id={'pref-delay-'+i} onClick={()=>onChange({delay:delta===0?0:Math.max(-10,Math.min(10,prefs.delay+delta))})}>{label}</button>)}</div>;
 const delay=(prefs.delay>0?'+':'')+prefs.delay.toFixed(2)+' s';
 return <section className={'player-preferences'+(compact?' compact-preferences':'')}>
 {show('playback')&&<>
 {row('hide','Automatically hide playback controls','autoHide',[[true,'On'],[false,'Off']],'Hide controls when no interaction is detected during playback.')}
 {row('autoplay','Automatically play next episode','autoplay',[[true,'On'],[false,'Off']],'Continue a series without returning to the episode list.')}
 {row('credits','Next-episode countdown fallback','creditsFallback',[[5,'5 sec'],[10,'10 sec'],[15,'15 sec'],[20,'20 sec'],[30,'30 sec']],'When credits are not marked, start the countdown this long before the end.')}
 {row('fit','Picture fit','fit',[['fit','Fit'],['zoom','Zoom'],['stretch','Stretch']],'Choose how video fits the player window.')}
 </>}
 {show('sources')&&<>
 {row('quality','Preferred maximum quality','quality',[[0,'Automatic'],[480,'480p'],[720,'720p'],[1080,'1080p'],[2160,'4K']],'Prefer streams at or below this resolution.')}
 {row('release','Release type preference','releaseType',[['auto','No preference'],['remux','Remux'],['encode','Encode'],['web','WEB']])}
 {row('hdr','Dynamic range preference','hdrPreference',[['auto','Automatic'],['sdr','Prefer SDR'],['hdr10','Prefer HDR10'],['dv','Prefer Dolby Vision']])}
 <p className="settings-hint muted">Source language takes priority over remembered providers. Quality and codec compatibility rank sources within the language preference. Labels are not guarantees.</p>
 </>}
 {show('audio')&&<>
 {row('audio','Preferred audio language','audioLanguage',languages,'Automatic prefers English.')}
 {row('audio-fallback','Fallback audio language','audioFallback',otherLanguages,'Used if the preferred language is unavailable.')}
 {row('compat','Audio compatibility','audioMode',[['auto','Automatic'],['compatible','Prefer AAC / MP3']],'Prefer broadly compatible audio formats when needed.')}
 </>}
 {show('subtitles')&&<>
 {row('subs','Preferred subtitle language','subtitleLanguage',otherLanguages)}
 {row('size','Subtitle size','size',[[80,'Small'],[100,'Medium'],[130,'Large'],[160,'Extra large']])}
 {row('color','Subtitle colour','color',Object.keys(colors).map(c=>[c,c.replace('_',' ')]))}
 {row('background','Subtitle background','background',[[true,'On'],[false,'Off']])}
 {compact?<SettingRow id="pref-delay-0" title="Subtitle timing" description={'Current offset: '+delay}>{timing}</SettingRow>:<><h3>Subtitle timing: {delay}</h3>{timing}</>}
 <p className="settings-hint muted">Appearance and timing apply to Tarn-rendered external subtitles. Native embedded tracks depend on the playback engine.</p>
 </>}
 {inPlayer&&<p className="muted">Explicit audio/subtitle selections for this title take precedence over these defaults. Language changes apply on the next source.</p>}
 </section>;
}
