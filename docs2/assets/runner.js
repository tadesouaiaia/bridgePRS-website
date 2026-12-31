'use strict';
(() => {
  const el = id => document.getElementById(id);
  const demo = el('bridge-runner').dataset.mode === 'demo';
  const api = '/api/bridgeprs';
  const submit = el('submit-fit'), status = el('run-status'), folder = el('folder');
  let metadata, inputs, payload, configNames, revision = 0, urls = [];
  const say = (message, error = false) => {
    status.textContent = message;
    status.dataset.error = String(error);
  };
  function reset() {
    ++revision;
    payload = null;
    submit.disabled = true;
    el('downloads').replaceChildren();
    el('downloads').hidden = true;
    urls.forEach(url => URL.revokeObjectURL(url));
    urls = [];
    if (!demo) {
      el('consent').checked = false;
      el('file-review').hidden = true;
    }
    return revision;
  }
  function verify(condition, message) {
    if (!condition) throw new Error(message);
  }
  const count = size => (size/1048576).toFixed(1)+' MiB';
  async function example(files, current) {
    const list = [];
    for (const entry of metadata.files) {
      if (current !== revision) return;
      const file = files.get(entry.name);
      verify(file, 'Missing '+entry.name+'. Choose the data folder in the extracted download.');
      const fail = entry.name+' differs from the downloaded example. Use an unmodified copy.';
      verify(file.size === entry.size, fail);
      const bytes = await file.arrayBuffer();
      const hash = await crypto.subtle.digest('SHA-256', bytes);
      verify(Array.from(new Uint8Array(hash), b => b.toString(16).padStart(2,'0')).join('') === entry.sha256, fail);
      list.push(bytes);
    }
    if (current !== revision) return;
    payload = new Blob(list);
    submit.disabled = false;
    say(list.length+' example files checked. Ready to send '+count(payload.size)+'.');
  }
  function options(select, prompt) {
    select.replaceChildren(new Option(prompt, ''));
    configNames.forEach(name => select.append(new Option(name,name)));
    select.onchange = review;
  }
  function addBase() {
    const row = document.createElement('div'), select = document.createElement('select');
    const label = document.createElement('label'), remove = document.createElement('button');
    label.textContent = 'Base config';
    options(select, 'Choose a base');
    remove.type = 'button';
    remove.textContent = 'Remove base';
    remove.onclick = () => { row.remove(); review(); };
    label.append(select);
    row.append(label, remove);
    el('bases').append(row);
    review();
  }
  // Rebase paths under the user-selected root. A browser has no absolute filesystem paths.
  function relative(name, path) {
    const parts = name.split('/').slice(0,-1);
    path = path.replaceAll('\\','/');
    verify(!/^(?:\/|~|[a-z]:)/i.test(path), 'In '+name+', use a path relative to the config for '+path);
    for (const part of path.split('/')) {
      if (!part || part === '.') continue;
      if (part === '..') {
        verify(parts.length, 'Path outside the study folder in '+name);
        parts.pop();
      } else parts.push(part);
    }
    return parts.join('/');
  }
  async function study(files, name, chosen) {
    const cfg = Object.create(null);
    verify(files.get(name).size < 65536, 'Check the config file size for '+name);
    for (let line of (await files.get(name).text()).split(/\r?\n/)) {
      line = line.trim();
      if (!line || line.startsWith('#')) continue;
      const at = line.indexOf('=');
      verify(at>0, 'Expected KEY=value in '+name);
      const key = line.slice(0, at).trim().toUpperCase();
      const value = line.slice(at+1).trim().replace(/^(["'])(.*)\1$/, '$2');
      verify(!Object.hasOwn(cfg,key),'Repeated '+key+' in '+name);
      if (value || key==='SUMSTATS_SUFFIX') cfg[key] = value;
    }
    for (const k of ['POP','LD_PATH','SNP_FILE','SUMSTATS_SIZE']) verify(cfg[k],name+' needs '+k);
    verify(Boolean(cfg.SUMSTATS_FILE)!==Boolean(cfg.SUMSTATS_PREFIX),'Choose a single GWAS layout in '+name);
    const use = path => {
      verify(files.has(path),'Missing '+path+' for '+name);
      chosen.add(path);
    };
    for (const k of ['LD_PATH','SNP_FILE','SUMSTATS_FILE','SUMSTATS_PREFIX','GENOTYPE_PREFIX','TUNING_PHENOTYPES','VALIDATION_PHENOTYPES']) {
      if (cfg[k]) cfg[k] = relative(name,cfg[k]);
    }
    for (const k of ['SNP_FILE','SUMSTATS_FILE','TUNING_PHENOTYPES','VALIDATION_PHENOTYPES']) if(cfg[k])use(cfg[k]);
    if (cfg.TUNING_PHENOTYPES || cfg.VALIDATION_PHENOTYPES) verify(cfg.GENOTYPE_PREFIX,'Supply GENOTYPE_PREFIX for phenotypes in '+name);
    use(cfg.LD_PATH+'/'+(cfg.LDPOP||cfg.POP)+'_IDs.txt');
    if(cfg.SUMSTATS_PREFIX) verify(cfg.SUMSTATS_SUFFIX!==undefined,'Set SUMSTATS_SUFFIX in '+name);
    let gwas = 0, ld = 0, genotypes = 0;
    for (let chr=1; chr<=22; ++chr) {
      const file = cfg.SUMSTATS_PREFIX+chr+cfg.SUMSTATS_SUFFIX;
      if (cfg.SUMSTATS_PREFIX && files.has(file)) {use(file); ++gwas;}
      for (const prefix of [cfg.LD_PATH+'/chr',cfg.GENOTYPE_PREFIX]) {
        if (!prefix || !files.has(prefix+chr+'.bed')) continue;
        for (const ext of ['.bed','.bim','.fam']) use(prefix+chr+ext);
        if(prefix===cfg.LD_PATH+'/chr') ++ld;
        if(prefix===cfg.GENOTYPE_PREFIX) ++genotypes;
      }
    }
    verify(cfg.SUMSTATS_FILE || gwas, 'No chromosome GWAS files match '+cfg.SUMSTATS_PREFIX);
    verify(ld,'Missing LD files in '+cfg.LD_PATH);
    verify(!cfg.GENOTYPE_PREFIX || genotypes,'Missing genotype files for '+cfg.POP);
    return cfg;
  }
  async function review() {
    const current = reset();
    const selections = [el('target'), ...el('bases').querySelectorAll('select')].map(x=>x.value);
    el('add-base').disabled = selections.length>=Math.min(configNames.length,4);
    if (selections.some(x=>!x)) return say('Select a config for each study.');
    try {
      verify(new Set(selections).size===selections.length, 'Choose a different config for each study.');
      const files = inputs, chosen = new Set(), studies = [];
      for (const name of selections) studies.push(await study(files, name, chosen));
      if (current!==revision) return;
      verify(new Set(studies.map(s=>s.POP)).size === studies.length, 'Give each study a distinct POP label.');
      const trait = el('trait').value.trim();
      verify(/^[a-zA-Z0-9_][a-zA-Z0-9_.-]{0,79}$/.test(trait),'Enter a valid phenotype column.');
      const list = Array.from(chosen).sort().map(name=>({name,size:files.get(name).size}));
      const header = new TextEncoder().encode(JSON.stringify({files:list,studies,trait}));
      const length = new DataView(new ArrayBuffer(4));
      length.setUint32(0,header.byteLength);
      const body = new Blob([length.buffer, header,...list.map(f=>files.get(f.name))]);
      verify(body.size<=metadata.limit,count(body.size)+' exceeds the '+count(metadata.limit)+' limit. Use the desktop program.');
      el('file-list').replaceChildren();
      for(const f of list) {
        const item = document.createElement('li');
        item.textContent = f.name;
        el('file-list').append(item);
      }
      el('file-count').textContent = 'Review '+list.length+' data files and '+studies.length+' config selections ('+count(body.size)+')';
      el('file-review').hidden = false;
      payload = body;
      say('Target '+studies[0].POP+(studies.length>1?' • Bases '+studies.slice(1).map(s=>s.POP).join(', '):' • Single population'));
    } catch (e) { if (current===revision) say(e.message,true); }
  }
  folder.onchange = async () => {
    const current = reset();
    if (!demo) el('study-settings').hidden = true;
    say('Checking the selected folder…');
    try {
      inputs = new Map();
      for (const file of folder.files) {
        const key = file.webkitRelativePath.split('/').slice(1).join('/');
        verify(key && !inputs.has(key), 'Choose a single folder in a browser that supports folder selection.');
        inputs.set(key,file);
      }
      if (demo) return await example(inputs,current);
      configNames = Array.from(inputs.keys()).filter(k=>/\.config$/i.test(k) && !k.endsWith('base-model.config')).sort();
      verify(configNames.length,'Choose the folder containing your .config files.');
      el('bases').replaceChildren();
      options(el('target'),'Choose the target');
      el('study-settings').hidden = false;
      await review();
    } catch(e) { if(current===revision) say(e.message,true); }
  };
  if (!demo) {
    el('add-base').onclick = addBase;
    el('trait').oninput = review;
    el('consent').onchange = () => {submit.disabled = !payload || !el('consent').checked;};
    el('destination').textContent = 'Server receiving the config settings and listed files: '+location.origin;
  }
  submit.onclick = async () => {
    if (!payload || submit.disabled || (!demo && !el('consent').checked)) return;
    const body = payload, current = reset();
    el('run-controls').hidden = true;
    say('Sending the selected files and fitting the score. Keep this page open.');
    try {
      const response = await fetch(api+(demo?'/demo':'/run'),{method:'POST', body,
        headers:{'Content-Type':'application/octet-stream','X-BridgePRS':'1'},redirect:'error'});
      const data = await response.json();
      if (current !== revision) return;
      verify(response.ok,data.error || 'The fit failed. Check your configs.');
      const box = el('downloads');
      const title = document.createElement('h3');
      title.textContent = 'Your results';
      box.append(title);
      for (const item of data.outputs) {
        const a = document.createElement('a');
        const blob = new Blob([Uint8Array.from(atob(item.data), c=>c.charCodeAt(0))],
          {type:item.name.endsWith('.pdf')?'application/pdf':'text/plain'});
        a.href = URL.createObjectURL(blob);
        urls.push(a.href);
        a.textContent = item.label;
        a.download = item.name;
        box.append(a);
      }
      const parts = [data.variants.toLocaleString()+' SNP weights'];
      if (data.scores) parts.push(data.scores.toLocaleString()+' scores');
      if (Number.isFinite(data.adjusted)) parts.push('adjusted R² = '+data.adjusted.toFixed(4));
      say(parts.join(' • '));
      for(const warning of data.warnings) {
        const p = document.createElement('p');p.textContent = warning;box.append(p);
      }
      box.hidden = false;
    } catch(e) { say(e.message || 'Run interrupted. Select the folder and try again.',true); }
    finally {
      folder.value = '';
      if (!demo) el('study-settings').hidden = true;
      el('run-controls').hidden = false;
    }
  };
  async function connect() {
    if (location.protocol==='file:') return say('Open this page through the local MkDocs server to run the analysis.');
    try {
      const response = await fetch(api,{cache:'no-store',redirect:'error'});
      metadata = await response.json();
      verify(response.ok && metadata.files?.length,'Service unavailable.');
      if (!demo && !metadata.private) return say('This server accepts only the public example. Use an approved private server or the desktop program for your own study.');
      verify(!demo || window.crypto?.subtle, 'Open the site over HTTPS or on localhost.');
      el('run-controls').hidden = false;
      say('');
    } catch (e) { say('The analysis server is unavailable here. Use the command line or the GUI.'); }
  }
  connect();
})();
