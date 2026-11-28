// Load public runtime assets sequentially, avoiding speculative download bursts.
// This never retries API calls, signing or ledger submissions.
(async () => {
  try {
    for (const template of document.querySelectorAll('script[type="application/x-stellar-runtime"]')) {
      const source = new URL(template.getAttribute('src'), document.baseURI);
      if (source.origin !== location.origin) throw new Error('Unexpected runtime origin');
      for (let attempt = 0; ; attempt++) {
        const script = document.createElement('script');
        script.src = source.href;
        script.async = false;
        if (template.hasAttribute('autostart')) script.setAttribute('autostart', template.getAttribute('autostart'));
        try {
          await new Promise((resolve, reject) => {
            const timeout = setTimeout(() => reject(new Error('Runtime download timed out')), 60000);
            script.onload = () => { clearTimeout(timeout); resolve(); };
            script.onerror = () => { clearTimeout(timeout); reject(new Error('Runtime download failed')); };
            document.body.append(script);
          });
          break;
        } catch (error) {
          script.remove();
          if (attempt >= 2) throw error;
        }
      }
    }
  } catch {
    const line = document.querySelector('.boot-line');
    if (line) line.textContent = 'A required application file could not be downloaded. Check your connection and reload; saved vault data has not been changed.';
    const error = document.getElementById('blazor-error-ui');
    if (error) error.style.display = 'block';
    console.error('StellarVault runtime download failed.');
  }
})();
