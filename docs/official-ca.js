/* The CA is an independent public record; the write credential never enters the client. */
(() => {
  const fields = [...document.querySelectorAll('[data-official-ca]')];
  if (!fields.length) return;
  const badge = document.querySelector('[data-ca-status]');
  const url = 'https://raw.githubusercontent.com/Mathumo007/mathumo/elysium-announcements/contract.json';
  let timer, pending = false, failures = 0, seenRecord = false;
  async function refresh() {
    clearTimeout(timer);
    if (document.hidden || pending) return;
    pending = true;
    const started = performance.now();
    try {
      const response = await fetch(url+'?v='+Math.floor(Date.now()/2000), {cache:'no-store', credentials:'omit', signal:AbortSignal.timeout(4500)});
      if (!response.ok) throw Error('Read unavailable');
      const {ca,chainId} = await response.json();
      if(chainId!==99901) throw Error('Invalid network');
      if (ca !== 'TBA' && !(typeof ca === 'string' && /^0x[0-9a-f]{40}$/i.test(ca))) throw Error('Invalid record');
      for (const field of fields) if (field.textContent !== ca) field.textContent = ca;
      seenRecord = true;
      if (badge) badge.textContent = ca === 'TBA' ? 'CONTRACT UNANNOUNCED' : 'CA PUBLISHED';
      failures = 0;
    } catch {
      failures++;
      if (badge) {
        badge.textContent = seenRecord ? 'LAST KNOWN RECORD' : 'RECORD UNAVAILABLE';
        if (!seenRecord) for (const field of fields) field.textContent = 'Unavailable';
      }
    }
    finally {
      pending = false;
      if (!document.hidden) timer = setTimeout(refresh, failures ? Math.min(8000, 750*2**Math.min(4,failures)) : Math.max(100,2000-(performance.now()-started)));
    }
  }
  document.addEventListener('visibilitychange',refresh);
  window.addEventListener('pageshow',refresh);
  refresh();
})();
