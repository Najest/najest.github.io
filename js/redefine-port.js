/* Redefine 文章组件交互：Tabs 切换 + 代码复制 */
(function () {
  'use strict';

  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('.rd-tab-btn');
    if (btn) {
      var tabs = btn.closest('.rd-tabs');
      if (!tabs) return;
      var target = btn.getAttribute('data-tab-target');
      tabs.querySelectorAll('.rd-tab-btn').forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      tabs.querySelectorAll('.rd-tab-panel').forEach(function (p) {
        p.hidden = p.id !== target;
      });
      return;
    }

    var copy = e.target.closest && e.target.closest('.rd-code .rd-copy');
    if (copy) {
      var box = copy.closest('.rd-code');
      var codeEl = box && box.querySelector('td.code pre, pre');
      if (!codeEl) return;
      var text = codeEl.innerText || codeEl.textContent || '';
      var done = function () {
        var old = copy.textContent;
        copy.textContent = '已复制';
        setTimeout(function () { copy.textContent = old; }, 1500);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(function () {});
      } else {
        var ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); done(); } catch (err) {}
        document.body.removeChild(ta);
      }
    }
  });
})();
