
// side-clean.js — move sliders to Settings & remove side menus
(function(){
  function $(s, r=document){ return r.querySelector(s); }
  function $all(s, r=document){ return Array.from(r.querySelectorAll(s)); }

  function relocateSliders(){
    const main = $('#mainMenu') || $('#menu') || document.body;
    let settings = $('#settingsPanel') || $('#settings') || $('[data-panel="settings"]');
    if (!settings){
      settings = document.createElement('div'); settings.id='settingsPanel';
      Object.assign(settings.style, {position:'fixed', right:'20px', bottom:'20px',
        background:'rgba(255,255,255,.92)', padding:'12px', borderRadius:'12px',
        boxShadow:'0 8px 18px rgba(0,0,0,.18)', zIndex: 9999});
      settings.innerHTML = '<div style="font-weight:800;margin-bottom:8px">Settings</div>';
      document.body.appendChild(settings);
    }
    const sliders = $all('input[type=\"range\"]', main);
    sliders.forEach(sl=>{
      if (sl.dataset.kpMoved) return;
      sl.dataset.kpMoved = '1';
      const wrap = document.createElement('div');
      wrap.style.margin='6px 0';
      const label = document.createElement('label');
      label.style.display='block'; label.style.fontWeight='700'; label.style.marginBottom='4px';
      const name = (sl.id||sl.name||'Control').replace(/[-_]/g,' ').toUpperCase();
      label.textContent = name.includes('MUSIC')?'Music':(name.includes('SFX')?'SFX':name);
      settings.appendChild(label);
      wrap.appendChild(sl);
      settings.appendChild(wrap);
    });
  }

  function removeSide(){
    document.querySelectorAll('#sideMenu, .side-menu, #leftMenu, #rightMenu, #drawerMenu').forEach(el=> el.remove());
    document.querySelectorAll('#menuToggle, .menu-btn, .hamburger, .hamburger-mini, .card-hamburger').forEach(el=> el.remove());
  }

  function init(){
    relocateSliders();
    removeSide();
  }
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
