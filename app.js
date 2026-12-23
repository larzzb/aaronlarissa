/* Only for the version on its own web address: keeps it on the home screen, and working offline. */
if (HOSTED) {
  const alone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const apple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const box = $('install'), go = $('installGo'), how = $('installHow'); let offer = null;

  /* either of the two may be holding the phone, so the labels describe the characters instead */
  $('herName').parentElement.firstChild.data = 'Name for the one with teal hair';
  $('himName').parentElement.firstChild.data = 'Name for the one with black hair';

  const show = () => {
    box.hidden = alone; go.hidden = !offer;
    how.textContent = offer ? 'Add it to your home screen and it opens like any other app, even without internet.'
      : apple ? 'In Safari, tap the Share button, then Add to Home Screen. Do this before writing any pages, because the home screen app keeps its own notebook.'
      : 'Open your browser’s menu and choose Install app or Add to Home screen.';
  };
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); offer = e; show(); });
  addEventListener('appinstalled', () => { offer = null; box.hidden = true; toast('It’s on your home screen now'); });
  go.onclick = async () => { const o = offer; if (!o) return; offer = null; await o.prompt(); await o.userChoice; show(); };
  show();

  if (!alone && matchMedia('(pointer:coarse)').matches) {
    let told = false; try { told = !!localStorage.getItem('room-install-tip'); } catch (e) {}
    if (!told) setTimeout(() => { if (document.querySelector('dialog[open]')) return; toast('Want this as an app? Tap Us to see how', 6000); try { localStorage.setItem('room-install-tip', '1'); } catch (e) {} }, 14000);
  }
  /* asks the browser not to clear the notebook when the phone runs low on space */
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(e => console.warn('offline copy', e));
}
