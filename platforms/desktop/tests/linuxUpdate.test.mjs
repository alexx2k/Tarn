import test from 'node:test';import assert from 'node:assert/strict';
import {mkdtemp,writeFile,readFile,stat,symlink,rm,realpath} from 'node:fs/promises';import os from 'node:os';import {spawn} from 'node:child_process';import path from 'node:path';
import updater from '../electron/update.cjs';
const names=v=>({win32:'Tarn-Desktop-'+v+'-win-x64.exe',linux:'Tarn-Desktop-'+v+'-linux-x64.AppImage'});
const release=(v,platforms)=>{const tag='desktop-v'+v,base='https://github.com/alexx2k/Tarn/releases/download/'+tag+'/';return {tag_name:tag,draft:false,prerelease:v.includes('-dev.'),assets:[...platforms.map(p=>names(v)[p]),'SHA256SUMS.txt'].map(name=>({name,state:'uploaded',size:123,browser_download_url:base+name}))};};
test('each platform is offered only releases that carry its own package',()=>{
 const rows=[release('0.3.0-dev.3',['win32']),release('0.3.0-dev.2',['win32','linux']),release('0.3.0-dev.1',['linux'])],now='0.2.0-dev.4';
 assert.equal(updater.findDesktopUpdate(rows,now,'linux').version,'0.3.0-dev.2');
 assert.match(updater.findDesktopUpdate(rows,now,'linux').url,/-linux-x64\.AppImage$/);
 assert.equal(updater.findDesktopUpdate(rows,now,'win32').version,'0.3.0-dev.3');
 assert.equal(updater.findDesktopUpdate(rows,now,'darwin'),null);
});
test('AppImage location must be an absolute path to an existing file',{skip:process.platform==='win32'},async()=>{
 const dir=await realpath(await mkdtemp(path.join(os.tmpdir(),'tarn-test-')));
 try{
  const file=path.join(dir,'Tarn.AppImage'),link=path.join(dir,'link');await writeFile(file,'old');await symlink(file,link);
  assert.equal(await updater.appImagePath({APPIMAGE:file}),file);assert.equal(await updater.appImagePath({APPIMAGE:link}),file);
  for(const bad of [undefined,'','Tarn.AppImage',dir,path.join(dir,'missing')])assert.equal(await updater.appImagePath({APPIMAGE:bad}),null);
 }finally{await rm(dir,{recursive:true,force:true});}
});
test('replacement keeps the installed path and is executable',{skip:process.platform==='win32'},async()=>{
 const dir=await mkdtemp(path.join(os.tmpdir(),'tarn-test-'));
 try{
  const target=path.join(dir,'Tarn.AppImage'),next=path.join(dir,'next');await writeFile(target,'old');await writeFile(next,'new',{mode:0o600});
  await updater.replaceAppImage(next,target);
  assert.equal(await readFile(target,'utf8'),'new');assert.equal((await stat(target)).mode&0o777,0o755);await assert.rejects(stat(next));
 }finally{await rm(dir,{recursive:true,force:true});}
});
test('relaunch waits for the old process to exit before starting the new one',{skip:process.platform==='win32'},async()=>{
 const dir=await mkdtemp(path.join(os.tmpdir(),'tarn test-')),old=spawn('sleep',['30']);
 try{
  const target=path.join(dir,'Tarn.AppImage'),marker=path.join(dir,'started');await writeFile(target,'#!/bin/sh\ntouch "$(dirname "$0")/started"\n',{mode:0o755});
  await updater.relaunchAppImage(target,old.pid);await new Promise(r=>setTimeout(r,400));await assert.rejects(stat(marker));
  old.kill();for(let i=0;i<50;i++){if(await stat(marker).catch(()=>null))break;await new Promise(r=>setTimeout(r,100));}
  assert.ok(await stat(marker));
 }finally{old.kill();await rm(dir,{recursive:true,force:true});}
});
