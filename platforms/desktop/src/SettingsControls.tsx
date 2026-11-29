import React from 'react';
import {optionIndex,selectedOption} from './settingsModel.mjs';
export function SettingRow({id,title,description,children}:{id:string;title:string;description?:string;children:React.ReactNode}){
 return <div className="setting-row"><div className="setting-copy"><label id={id+'-label'} htmlFor={id}>{title}</label>{description&&<p id={id+'-help'}>{description}</p>}</div><div className="setting-control">{children}</div></div>;
}
export function SettingSelect<T extends string|number>({id,title,description,options,value,onChange}:{id:string;title:string;description?:string;options:readonly (readonly [T,string])[];value:T;onChange:(value:T)=>void}){
 const index=optionIndex(options,value);
 return <SettingRow id={id} title={title} description={description}><select id={id} data-focus value={index<0?'':String(index)} aria-describedby={description?id+'-help':undefined} onChange={e=>{const v=selectedOption(options,e.target.value);if(v!==undefined)onChange(v);}}>{index<0&&<option value="" disabled>{String(value)} (saved)</option>}{options.map(([v,label],i)=><option key={String(v)} value={String(i)}>{label}</option>)}</select></SettingRow>;
}
export function SettingToggle({id,title,description,value,onChange}:{id:string;title:string;description?:string;value:boolean;onChange:(value:boolean)=>void}){
 return <SettingRow id={id} title={title} description={description}><button id={id} data-focus type="button" role="switch" aria-checked={value} aria-labelledby={id+'-label'} aria-describedby={description?id+'-help':undefined} className="setting-toggle" onClick={()=>onChange(!value)}><span aria-hidden="true">{value?'On':'Off'}</span><span className={'setting-switch'+(value?' on':'')} aria-hidden="true"><i/></span></button></SettingRow>;
}
export function SettingButton({id,title,description,label,onClick,disabled=false}:{id:string;title:string;description?:string;label:string;onClick:()=>void;disabled?:boolean}){
 return <SettingRow id={id} title={title} description={description}><button id={id} data-focus type="button" className="setting-action" disabled={disabled} onClick={onClick}>{label}</button></SettingRow>;
}
