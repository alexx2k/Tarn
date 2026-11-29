// Settings labels and notification policy are independent of the renderer.
export const settingsSections=[
 {id:'account',label:'Account & profiles',description:'Your profile, linked account and viewing history'},
 {id:'home',label:'Appearance & home',description:'Startup, navigation and spoiler protection'},
 {id:'playback',label:'Playback',description:'Autoplay, controls and picture fit'},
 {id:'sources',label:'Sources & quality',description:'Resolution, release type and dynamic range'},
 {id:'audio',label:'Audio',description:'Preferred languages and codec compatibility'},
 {id:'subtitles',label:'Subtitles',description:'Language, appearance and timing'},
 {id:'addons',label:'Add-ons',description:'Installed add-ons and catalogue layout'},
 {id:'about',label:'About & updates',description:'Installed version, update checks and release information'},
 {id:'diagnostics',label:'Diagnostics',description:'Storage and connection testing'}
];
export function tabLabel(name){return name==='Series'?'Shows':name==='My List'?'My Tarn':name;}
export function showUpdateNotice(enabled,releaseVersion,dismissedVersion,playing){return enabled===true&&!!releaseVersion&&releaseVersion!==dismissedVersion&&!playing;}
export function optionIndex(options,current){return options.findIndex(([v])=>v===current);}
export function selectedOption(options,index){return /^\d+$/.test(String(index))?options[Number(index)]?.[0]:undefined;}
export function resetAppearance(defaults,current){return {...defaults,updates:current.updates};}
