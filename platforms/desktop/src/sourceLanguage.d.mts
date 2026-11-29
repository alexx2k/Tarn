import type {Source} from './playback.mjs';
import type {Prefs} from './playerPrefs.mjs';
export function sourceLanguageHints(source:Partial<Source>):{languages:string[];multi:boolean};
export function preferredLanguage(prefs?:Partial<Prefs>):string;
export function languageTier(source:Partial<Source>,wanted?:string,fallback?:string):number;
export function languageFirst(sources:Source[],wanted?:string,fallback?:string):Source[];
export function nextManualSource(length:number,current:number,attempted:Set<number>):number;
export function sourceLanguageLabel(source:Partial<Source>):string;
