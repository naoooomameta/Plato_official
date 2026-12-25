/* 指導歴などの年数を、毎年4月1日（日本時間）に自動で1増やす。
   data-years の値は 2026年度（2026年4月〜2027年3月）時点の年数。
   人数（累計200名など）は対象外。 */
(function(){
  var BASE_FISCAL_YEAR = 2026;
  function fiscalYear(date){
    var jst = new Date(date.getTime() + 9 * 3600 * 1000);
    return jst.getUTCFullYear() - (jst.getUTCMonth() < 3 ? 1 : 0);
  }
  var added = Math.max(0, fiscalYear(new Date()) - BASE_FISCAL_YEAR);
  window.teachingYears = function(base){ return base + added; };
  var els = document.querySelectorAll('[data-years]');
  for (var i = 0; i < els.length; i++) {
    els[i].textContent = window.teachingYears(Number(els[i].getAttribute('data-years')));
  }
})();
