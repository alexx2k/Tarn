import type {HomePrefs} from './customisation.mjs';
export type SettingsSection='account'|'home'|'playback'|'sources'|'audio'|'subtitles'|'addons'|'about'|'diagnostics';
export const settingsSections:readonly {id:SettingsSection;label:string;description:string}[];
export function tabLabel(name:string):string;
export function showUpdateNotice(enabled:boolean,releaseVersion:string|undefined,dismissedVersion:string,playing:boolean):boolean;
export function optionIndex<T>(options:readonly (readonly [T,string])[],current:T):number;
export function selectedOption<T>(options:readonly (readonly [T,string])[],index:string):T|undefined;
export function resetAppearance(defaults:HomePrefs,current:HomePrefs):HomePrefs;
