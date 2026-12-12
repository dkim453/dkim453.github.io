// 뽑기 확률 계산기. 셈은 아래 세 함수뿐이고, build.mjs 가 같은 파일로 셈을 검사해요.
// p = 한 번 뽑을 때 확률(0~1), pity = 천장(그 횟수째에는 반드시 나옴, 0이면 없음)
function atLeastOnce(p, n, pity) {
  if (pity && n >= pity) return 1;
  return 1 - Math.pow(1 - p, n);
}
function pullsFor(p, target, pity) {
  if (p >= 1) return 1;
  var n = Math.ceil(Math.log(1 - target) / Math.log(1 - p) - 1e-9);
  return pity ? Math.min(n, pity) : n;
}
function expectedPulls(p, pity) {
  return pity ? (1 - Math.pow(1 - p, pity)) / p : 1 / p;
}

if (typeof document !== 'undefined') {
  var $ = function (id) { return document.getElementById(id); };
  var num = function (x) { return x.toLocaleString('ko-KR', { maximumFractionDigits: 1 }); };
  var pct = function (x) { return (x * 100 >= 99.95 && x < 1 ? '99.9' : num(Math.round(x * 1000) / 10)) + '%'; };
  var run = function () {
    var p = parseFloat($('g-p').value) / 100;
    var n = parseInt($('g-n').value, 10);
    var pity = parseInt($('g-pity').value, 10) || 0;
    var price = parseFloat($('g-price').value) || 0;
    if (!(p > 0 && p <= 1) || !(n >= 1) || pity < 0) {
      $('g-out').hidden = true; $('g-err').hidden = false; return;
    }
    $('g-out').hidden = false; $('g-err').hidden = true;
    $('r-once').textContent = pct(atLeastOnce(p, n, pity));
    $('r-50').textContent = num(pullsFor(p, 0.5, pity)) + '번';
    $('r-90').textContent = num(pullsFor(p, 0.9, pity)) + '번';
    $('r-99').textContent = num(pullsFor(p, 0.99, pity)) + '번';
    $('r-avg').textContent = num(Math.round(expectedPulls(p, pity) * 10) / 10) + '번';
    $('r-count').textContent = pity ? '천장이 있으면 따로 셈해야 해요' : num(Math.round(n * p * 100) / 100) + '개';
    $('r-cost').textContent = price ? num(Math.round(expectedPulls(p, pity) * price)) + '원 (90%까지는 ' + num(pullsFor(p, 0.9, pity) * price) + '원)' : '한 번 값을 넣으면 보여요';
  };
  document.querySelectorAll('#gacha input').forEach(function (i) { i.addEventListener('input', run); });
  run();
}
