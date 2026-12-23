// 予約日制御：今日から3日後以降、日曜・月曜・祝日は選択不可
(function() {
  var holidays = [
    '2026-01-01','2026-01-12','2026-02-11','2026-02-23',
    '2026-03-20','2026-04-29','2026-05-03','2026-05-04',
    '2026-05-05','2026-05-06','2026-07-20','2026-08-11',
    '2026-09-21','2026-09-22','2026-09-23','2026-10-12',
    '2026-11-03','2026-11-23',
    '2026-12-29','2026-12-30','2026-12-31',
    '2027-01-01','2027-01-02','2027-01-03','2027-01-04','2027-01-11','2027-02-11','2027-02-23',
    '2027-03-21','2027-03-22','2027-04-29','2027-05-03',
    '2027-05-04','2027-05-05','2027-07-19','2027-08-11',
    '2027-09-20','2027-09-23','2027-10-11','2027-11-03',
    '2027-11-23'
  ];
  function isHoliday(str) { return holidays.indexOf(str) !== -1; }
  var specialOpenDates = ['2026-12-27','2026-12-28']; // 臨時診療日（日曜・月曜でも選択可）

  var today = new Date();
  today.setHours(0,0,0,0);
  var minDate = new Date(today);
  minDate.setDate(minDate.getDate() + 3);
  var y = minDate.getFullYear();
  var m = ('0' + (minDate.getMonth() + 1)).slice(-2);
  var d = ('0' + minDate.getDate()).slice(-2);
  var minStr = y + '-' + m + '-' + d;
  ['date1'].forEach(function(n) {
    var el = document.querySelector('input[name="' + n + '"]');
    if (el) el.min = minStr;
  });

  document.addEventListener('change', function(e) {
    if (!e.target.name || !['date1'].includes(e.target.name)) return;
    var parts = e.target.value.split('-');
    if (parts.length < 3) return;
    var day = new Date(parts[0], parts[1] - 1, parts[2]).getDay();
    if (specialOpenDates.indexOf(e.target.value) === -1 && (day === 0 || day === 1 || isHoliday(e.target.value))) {
      alert('休診日（日曜・月曜・祝日・年末年始）のため選択できません。別の日程をお選びください。');
      e.target.value = '';
    }
  });
})();

// フォーム送信処理
document.getElementById('reservation-form').addEventListener('submit', function(e) {
  e.preventDefault();
  var form = this;
  var btn = form.querySelector('button[type="submit"]');
  btn.disabled = true;
  btn.textContent = '送信中...';
  var data = new FormData(form);
  fetch('https://api.web3forms.com/submit', { method: 'POST', body: data })
    .then(function(res) { return res.json(); })
    .then(function(json) {
      if (json.success) {
        window.location.href = '/eye-thanks/';
      } else {
        alert('送信に失敗しました。お電話（082-222-6671）にてご連絡ください。');
        btn.disabled = false;
        btn.textContent = '送信する';
      }
    })
    .catch(function() {
      alert('送信に失敗しました。お電話（082-222-6671）にてご連絡ください。');
      btn.disabled = false;
      btn.textContent = '送信する';
    });
});
