'use strict';
(() => {
  const el = id => document.getElementById(id);
  const video = el('film'), books = window.bridgeTours;
  const synth = window.speechSynthesis;
  const voice = el('voices'), enabled = el('narrate'), pace = el('pace');
  const note = el('voice-note');
  const speech = !!(synth && window.SpeechSynthesisUtterance);
  let current, index = -1, spoken = -1, generation = 0, available = [];
  const stop = () => {
    ++generation;
    if (speech) synth.cancel();
    spoken = -1;
  };
  const selectVoice = () => {
    const selected = voice.value;
    const british = v => /^en[-_]GB\b/i.test(v.lang);
    const preferred = v => british(v) && /\b(male|daniel|george|ryan|arthur|oliver|thomas|alfie|brian|en-gb-x-gbd-local)\b/i.test(v.name);
    const rank = v => preferred(v) ? 0 : british(v) ? 1 : 2;
    available = synth.getVoices().filter(v => /^en\b|^en_/i.test(v.lang))
      .sort((a,b) => rank(a)-rank(b) || a.name.localeCompare(b.name));
    voice.replaceChildren();
    for (const v of available) voice.append(new Option(v.name+' ('+v.lang+')',v.voiceURI));
    if (voice.dataset.chosen && available.some(v => v.voiceURI === selected)) voice.value = selected;
    if (!available.length) voice.append(new Option('Browser default',''));
    voice.disabled = !available.length;
  };
  if (speech) {
    selectVoice();
    synth.addEventListener('voiceschanged',selectVoice);
    el('settings').hidden = false;
  } else note.textContent = 'Captions are on. This browser has no speech support.';
  function sync() {
    const cues = current.cues;
    let i = 0;
    while (i+1 < cues.length && video.currentTime >= cues[i+1].start) ++i;
    if (i !== index) {
      index = i;
      Array.from(el('chapters').children).forEach((li,k) => {
        if (k===i) li.setAttribute('aria-current','step');
        else li.removeAttribute('aria-current');
      });
    }
    if (!speech || !enabled.checked || video.paused || video.seeking || spoken === i) return;
    stop();
    spoken = i;
    const id = generation;
    const phrase = new window.SpeechSynthesisUtterance(cues[i].text.replace(/\bPDF\b/g,'P D F').replace(/\bA1\b/g,'A one'));
    const v = available.find(v => v.voiceURI === voice.value);
    if (v) phrase.voice = v;
    phrase.lang = v ? v.lang : 'en-GB';
    phrase.rate = Number(pace.value) * video.playbackRate;
    phrase.onerror = () => {
      if (generation === id) {
        enabled.checked = false;
        note.textContent = 'This voice could not play. Choose a different voice or follow the captions.';
      }
    };
    synth.speak(phrase);
  }
  function load() {
    const choice = Object.keys(books).find(k => '#'+k === location.hash);
    if (current && !choice && location.hash) return;
    const key = choice || 'gui';
    if (current === books[key]) return;
    video.pause();stop();index = -1;
    current = books[key];
    for (const k of Object.keys(books)) {
      if (k===key) el(k).setAttribute('aria-current','true'); else el(k).removeAttribute('aria-current');
    }
    video.poster = 'assets/tour-'+key+'.png';
    video.setAttribute('aria-label',current.name);
    el('download').href = video.src = 'assets/'+current.file;
    el('reading').href = key === 'config' ? 'guide.html#prepare-one-config-per-study' : key+'.html';
    el('source-note').textContent = key === 'gui' ?
      'The GUI is reconstructed from the Linux program’s Tk controls and example settings. Appearance varies by operating system.' :
      'This walkthrough uses the supplied example files. Pause at any step to copy a command from the written guide.';
    el('chapters').replaceChildren();
    for (const cue of current.cues) {
      const li = document.createElement('li'), b = document.createElement('button');
      b.type = 'button';
      b.textContent = Math.floor(cue.start/60)+':'+String(cue.start%60).padStart(2,'0')+'  '+cue.title;
      b.onclick = () => {
        stop();
        video.currentTime = cue.start;
        video.play().catch(() => {note.textContent = 'Press Play to continue.';});
        video.scrollIntoView({block:'nearest'});
      };
      li.append(b);el('chapters').append(li);
    }
    sync();
  }
  for (const event of ['playing','timeupdate','seeked']) video.addEventListener(event,sync);
  for (const event of ['pause','ended','seeking','waiting']) video.addEventListener(event,stop);
  for (const control of [voice,pace,enabled]) control.onchange = () => {
    if (control===voice) {voice.dataset.chosen = "yes";enabled.checked = true;}
    note.textContent = ''; stop(); sync();
  };
  el('preview-voice').onclick = () => {
    video.pause();
    stop();
    const id = generation;
    note.textContent = '';
    const phrase = new window.SpeechSynthesisUtterance('Welcome to Bridge P R S two. We will begin with the example data.');
    const v = available.find(v => v.voiceURI === voice.value);
    if (v) phrase.voice = v;
    phrase.lang = v ? v.lang : 'en-GB';
    phrase.rate = Number(pace.value);
    phrase.onerror = () => {if (id===generation) note.textContent='This voice is unavailable. Choose a different voice.';};
    synth.speak(phrase);
  };
  window.addEventListener('pagehide',stop);
  window.addEventListener('hashchange',load);
  load();
})();
