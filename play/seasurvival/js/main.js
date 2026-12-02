/* ============================================================
   海上生存 · 启动
   ============================================================ */
(function () {
  'use strict';

  function boot() {
    const game = new window.SeaGame();
    window.__sea = game;

    setTimeout(() => {
      const loading = document.getElementById('loading');
      if (loading) {
        loading.style.opacity = '0';
        setTimeout(() => loading.classList.add('hidden'), 850);
      }
    }, 450);

    // 页面失焦时释放按键
    window.addEventListener('blur', () => { game.R.keys = {}; });

    // 离开页面前保存
    window.addEventListener('beforeunload', () => {
      if (game.S.started && !game.S.dead) game.autosave();
    });

    console.log('[SeaSurvival] ready · day', game.S.day, '· webgl', game.world.renderer.capabilities.isWebGL2 ? '2' : '1');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
