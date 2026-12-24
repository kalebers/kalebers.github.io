(function(){
  const root=document.documentElement;
  const toggle=document.querySelector('[data-theme-toggle]');
  function syncTheme(){if(!toggle)return;const dark=root.dataset.theme==='dark';toggle.setAttribute('aria-label',dark?'Switch to light theme':'Switch to dark theme');toggle.setAttribute('aria-pressed',String(dark));}
  syncTheme();
  toggle?.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';localStorage.setItem('theme-preference',root.dataset.theme);syncTheme();});
  const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav-menu');
  menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open);});
  nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{menu?.setAttribute('aria-expanded','false');nav.classList.remove('open');}));
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change',event=>{if(!localStorage.getItem('theme-preference')){root.dataset.theme=event.matches?'dark':'light';syncTheme();}});
})();
