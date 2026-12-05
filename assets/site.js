(function(){
  var menu=document.querySelector('[data-menu-toggle]');
  var nav=document.querySelector('[data-nav]');
  if (!menu || !nav) return;
  function setOpen(open) {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.textContent = open ? 'Close' : 'Menu';
  }
  menu.addEventListener('click', function () { setOpen(!nav.classList.contains('open')); });
  nav.addEventListener('click', function (event) { if (event.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && nav.classList.contains('open')) { setOpen(false); menu.focus(); }
  });
})();
/* The icon remains an icon after copying; the live status supplies feedback. */
(function () {
  const button = document.querySelector('[data-copy-address]');
  const address = document.querySelector('#server-address');
  const status = document.querySelector('#copy-status');
  if (!button || !address || !status) return;
  let timer;
  button.addEventListener('click', async function () {
    let copied = false;
    try { await navigator.clipboard.writeText(address.textContent); copied = true; }
    catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(address);
      selection.removeAllRanges();
      selection.addRange(range);
      try { copied = document.execCommand('copy'); } catch {}
      if (copied) selection.removeAllRanges();
    }
    button.dataset.copied = String(copied);
    status.textContent = copied ? 'Copied' : 'Address selected. Copy it manually.';
    status.classList.toggle('manual', !copied);
    clearTimeout(timer);
    timer = setTimeout(function () {
      delete button.dataset.copied;
      status.textContent = '';
      status.classList.remove('manual');
    }, 2600);
  });
})();
