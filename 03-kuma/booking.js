(() => {
  const form = document.querySelector('#reservation-form');
  if (!form) return;

  // 第2・第3希望日の表示制御
  const pref2 = document.querySelector('#preference-2');
  const pref3 = document.querySelector('#preference-3');
  const date1Input = form.querySelector('[name="date1"]');
  const date2Input = form.querySelector('[name="date2"]');

  if (date1Input && pref2) {
    date1Input.addEventListener('change', () => {
      if (date1Input.value) {
        pref2.hidden = false;
        pref2.disabled = false;
      }
    });
  }
  if (date2Input && pref3) {
    date2Input.addEventListener('change', () => {
      if (date2Input.value) {
        pref3.hidden = false;
        pref3.disabled = false;
      }
    });
  }

  // 日付の最小値を今日に設定
  const today = new Date().toISOString().split('T')[0];
  form.querySelectorAll('input[type="date"]').forEach(el => { el.min = today; });

  // フォーム送信
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const submit = form.querySelector('.form-submit');
    const status = form.querySelector('.form-status');
    submit.disabled = true;
    if (status) status.textContent = '';

    const data = new FormData(form);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: data,
      });
      const json = await response.json();
      if (json.success) {
        window.location.href = '/kuma-thanks/';
      } else {
        if (status) status.textContent = '送信に失敗しました。お電話にてお問い合わせください。';
        submit.disabled = false;
      }
    } catch {
      if (status) status.textContent = '通信エラーが発生しました。お電話にてお問い合わせください。';
      submit.disabled = false;
    }
  });
})();
