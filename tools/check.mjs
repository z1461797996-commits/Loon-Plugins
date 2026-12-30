import {readdirSync, readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('../', import.meta.url)));
const files = readdirSync('.');
const plugins = files.filter(f=>f.endsWith('.lpx'));
const scripts = files.filter(f=>f.endsWith('.js'));
const readme = readFileSync('README.md','utf8');
const errors = [];
if (!plugins.length) errors.push('No plugins found');
for (const f of plugins) {
  const url = 'https://raw.githubusercontent.com/z1461797996-commits/Loon-Plugins/main/'+encodeURIComponent(f);
  const row = readme.split('\n').find(s=>s.includes(']('+f+')')) || '';
  if (!row.includes(']('+url+')') || !row.includes('](https://www.nsloon.com/openloon/import?plugin='+encodeURIComponent(url)+')'))
    errors.push('Check README links for '+f);
  if (!readFileSync(f,'utf8').trim()) errors.push('Empty plugin: '+f);
}
for (const [,f] of readme.matchAll(/\]\(([\w.-]+\.lpx)\)/g))
  if (!plugins.includes(f)) errors.push('Missing plugin: '+f);
for (const f of scripts) {
  const result=spawnSync(process.execPath,['--check','./'+f],{encoding:'utf8'});
  if (result.status!==0) errors.push(f+' '+(result.stderr || result.error));
}
console.log(plugins.length+' plugins, '+scripts.length+' scripts');
const base = 'https://raw.githubusercontent.com/z1461797996-commits/Loon-Plugins/main/';
for (const f of plugins) {
  const config = readFileSync(f, 'utf8');
  for (const [,url] of config.matchAll(/script-path\s*=\s*([^,\s]+)/g)) {
    if (url.startsWith(base) && !scripts.includes(url.slice(base.length)))
      errors.push(f+': missing script '+url);
  }
}
if (errors.length) {console.error(errors.join("\\n")); process.exitCode=1;}
