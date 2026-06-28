// ── BLACK GARDEN MUSIC MANAGER ──
// Audio is unlocked by the tap on countdown's Enter button
(function(){
  const audio  = new Audio('music.mp3');
  audio.loop   = true;
  audio.volume = 0;
  let started  = false;

  function fadeIn(){
    let vol = 0;
    const t = setInterval(()=>{
      vol = Math.min(vol + 0.005, 0.18);
      audio.volume = vol;
      if(vol >= 0.18) clearInterval(t);
    }, 100);
  }

  function start(){
    if(started) return;
    started = true;
    audio.play().then(()=> fadeIn()).catch(()=>{
      // Fallback: try on next interaction
      const retry = ()=>{
        audio.play().then(()=> fadeIn()).catch(()=>{});
        document.removeEventListener('click', retry);
        document.removeEventListener('touchstart', retry);
      };
      document.addEventListener('click',      retry, {once:true});
      document.addEventListener('touchstart', retry, {once:true});
    });
  }

  // Auto start immediately — works because audio was
  // unlocked by the tap on the previous page
  window.addEventListener('DOMContentLoaded', ()=> start());

  // Also try on any interaction as fallback
  ['click','touchstart'].forEach(ev=>{
    document.addEventListener(ev, ()=> start(), {once:true});
  });

  window.BGMusic = {
    audio, start, fadeIn,
    setTrack(url){
      let v = audio.volume;
      const t = setInterval(()=>{
        v = Math.max(v - 0.005, 0);
        audio.volume = v;
        if(v <= 0){
          clearInterval(t);
          audio.src = url;
          audio.load();
          audio.play().then(()=> fadeIn()).catch(()=>{});
        }
      }, 80);
    }
  };
})();
