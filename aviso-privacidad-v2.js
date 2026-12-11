/* (11-dic-2026, SEGURIDAD, v3: portal sin cuentas personales; el fichero conserva su nombre «v2» para no tocar index.html) · (4-dic-2026, Iago; v2 del aviso: ancho completo en móvil) Aviso único: «Hemos actualizado la información de privacidad (versión 2)».
   Sale una sola vez por navegador; «Entendido» lo guarda. Aditivo: quitar la línea <script> lo desactiva. */
(function(){
  try{
    var KEY='lm_privacidad_visto', V='v3';
    try{ if(localStorage.getItem(KEY)===V) return; }catch(e){}
    function pintar(){
      try{
        if(document.getElementById('lm-aviso-priv')) return;
        var d=document.createElement('div'); d.id='lm-aviso-priv';
        d.setAttribute('role','dialog'); d.setAttribute('aria-label','Información de privacidad actualizada');
        d.style.cssText='position:fixed;left:16px;right:16px;bottom:18px;margin:0 auto;z-index:2147483000;'+
          'max-width:560px;box-sizing:border-box;padding:14px 16px;border-radius:12px;'+
          'background:rgba(14,18,32,.94);border:1px solid rgba(255,255,255,.16);box-shadow:0 10px 30px rgba(0,0,0,.45);'+
          'color:#eef2fb;font:14px/1.45 "Helvetica Neue",Arial,system-ui,sans-serif;display:flex;gap:12px;align-items:center;flex-wrap:wrap';
        var t=document.createElement('div'); t.style.cssText='flex:1 1 260px;min-width:0';
        t.innerHTML='<b>Desde el 11 de diciembre el portal funciona sin cuentas personales.</b> Entras con el código de tu curso y no se guarda nada a tu nombre. Lo explicamos en la información de privacidad (versión 3).';
        var a=document.createElement('a'); a.href='politica-privacidad.html'; a.target='_blank'; a.rel='noopener'; a.textContent='Leer';
        a.style.cssText='color:#eef2fb;text-decoration:none;border:1px solid rgba(255,255,255,.28);border-radius:8px;padding:7px 12px;font-weight:600';
        var b=document.createElement('button'); b.type='button'; b.textContent='Entendido';
        b.style.cssText='background:#eef2fb;color:#0e1220;border:0;border-radius:8px;padding:8px 14px;font-weight:700;cursor:pointer';
        b.onclick=function(){ try{ localStorage.setItem(KEY,V); }catch(e){} try{ d.remove(); }catch(e){ d.style.display='none'; } };
        var r=document.createElement('div'); r.style.cssText='display:flex;gap:8px;flex:0 0 auto;align-items:center';
        r.appendChild(a); r.appendChild(b);
        d.appendChild(t); d.appendChild(r); document.body.appendChild(d);
      }catch(e){}
    }
    if(document.readyState==='complete') setTimeout(pintar,2500); else window.addEventListener('load',function(){ setTimeout(pintar,2500); });
  }catch(e){}
})();
