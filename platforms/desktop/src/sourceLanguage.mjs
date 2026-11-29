import {language} from './playerPrefs.mjs';
// Metadata hints only: never claim a language was decoded from a source label.
const hints=[
 ['en',/\b(?:english|eng)\b|🇬🇧|🇺🇸/iu],['fr',/\b(?:french|français|francais|fre|fra|truefrench|vff|vfq|vf)\b|🇫🇷/iu],
 ['ja',/\b(?:japanese|jpn|jap|japanese.audio)\b|🇯🇵/iu],['es',/\b(?:spanish|español|espanol|castellano|latino|latam|spa)\b|🇪🇸|🇲🇽/iu],
 ['de',/\b(?:german|deutsch|ger|deu)\b|🇩🇪/iu],['it',/\b(?:italian|italiano|ita)\b|🇮🇹/iu],['pt',/\b(?:portuguese|português|por|pt-br)\b|🇵🇹|🇧🇷/iu],
 ['ko',/\b(?:korean|kor)\b|🇰🇷/iu],['zh',/\b(?:chinese|mandarin|cantonese|chi|zho)\b|🇨🇳/iu],['ru',/\b(?:russian|rus)\b|🇷🇺/iu],
 ['hi',/\b(?:hindi|hin)\b|🇮🇳/iu],['ar',/\b(?:arabic|ara)\b/iu],['pl',/\b(?:polish|pol)\b|🇵🇱/iu],['nl',/\b(?:dutch|nld|dut)\b|🇳🇱/iu],['tr',/\b(?:turkish|tur)\b|🇹🇷/iu]
];
export function sourceLanguageHints(source){
 const parts=[source?.name,source?.description,source?.filename].filter(x=>typeof x==='string');
 // Ignore subtitle-only metadata and common trailing subtitle markers.
 const label=parts.flatMap(x=>x.split(/\r?\n/)).filter(x=>!/(?:^|\s)(?:subtitles?|subs|captions)\s*[:=]/i.test(x)).map(x=>x.replace(/\b(?:english|eng|french|fra|fre|japanese|jpn|spanish|spa)\s*[-_. ]*(?:subs?|subtitles?|subbed|srt)\b/gi,'').replace(/\b(?:subs?|subtitles?|captions)\s*[:=]\s*.*$/i,'')).join(' ');
 const languages=hints.filter(([,re])=>re.test(label)).map(([code])=>code);
 const multi=/\b(?:multi(?:[ ._-]?(?:audio|lang(?:uage)?))?|dual[ ._-]?audio|multilingual)\b/i.test(label);
 return {languages,multi};
}
export function preferredLanguage(prefs){const value=language(prefs?.audioLanguage);return value&&value!=='auto'?value:'en';}
export function languageTier(source,wanted='en',fallback='off'){
 const {languages,multi}=sourceLanguageHints(source);
 if(languages.includes(wanted))return 0;
 if(fallback!=='off'&&languages.includes(fallback))return 1;
 if(multi)return 2;
 if(!languages.length)return 3;
 return 4;
}
export function languageFirst(sources,wanted='en',fallback='off'){
 return sources.map((s,i)=>({s,i,tier:languageTier(s,wanted,fallback)})).sort((a,b)=>a.tier-b.tier||a.i-b.i).map(x=>x.s);
}
export function nextManualSource(length,current,attempted){
 if(!Number.isInteger(length)||length<=0)return -1;
 for(let offset=1;offset<=length;offset++){const i=(Math.max(-1,current)+offset)%length;if(i!==current&&!attempted.has(i))return i;}
 return -1;
}
export function sourceLanguageLabel(source){
 const {languages,multi}=sourceLanguageHints(source);const names={en:'English',fr:'French',ja:'Japanese',es:'Spanish',de:'German',it:'Italian',pt:'Portuguese',ko:'Korean',zh:'Chinese',ru:'Russian',hi:'Hindi',ar:'Arabic',pl:'Polish',nl:'Dutch',tr:'Turkish'};
 return languages.length?languages.map(x=>names[x]||x).join(' / ')+(multi?' · Multilingual':''):multi?'Multilingual (languages unconfirmed)':'Language unknown';
}
