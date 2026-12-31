'use strict';
(() => {
  const picker = document.getElementById('panel-folder');
  const choice = document.getElementById('panel-pop');
  const status = document.getElementById('panel-status');
  const lines = document.getElementById('panel-config');
  let folder = '';
  if (!('webkitdirectory' in picker)) return;
  document.getElementById('panel-picker').hidden = false;
  choice.onchange = () => {
    lines.hidden = !choice.value;
    lines.textContent = choice.value ? 'LD_PATH='+folder+'\nLDPOP='+choice.value : '';
  };
  picker.onchange = () => {
    // Only inspect file names and sizes. Never open or upload genotype data.
    const labels = new Set();
    choice.replaceChildren(new Option('Choose a population',''));
    choice.value = '';
    choice.onchange();
    choice.disabled = true;
    for (const file of picker.files) {
      const match = /^([^/\r\n]+)\/([a-zA-Z0-9_-]+)_IDs\.txt$/.exec(file.webkitRelativePath);
      if (match && file.size > 0) {
        folder = match[1];
        labels.add(match[2]);
      }
    }
    if (!labels.size) {
      status.textContent = 'Choose the folder containing the ID lists, such as AFR_IDs.txt.';
      return;
    }
    const names = [...labels].sort();
    for (const pop of names) choice.append(new Option(pop,pop));
    status.textContent = 'Found '+names.join(', ');
    choice.disabled = false;
  };
})();
