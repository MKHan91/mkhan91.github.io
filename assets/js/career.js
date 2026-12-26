/* Keeps the career length on the home page current.
   Months are counted with both the first month and the present month included,
   so 2019-03 seen in 2026-12 reads 7년 10개월. Without this script the page
   shows the length that was written into the HTML. */
(() => {
  const chip = document.querySelector('[data-career-since]');
  if (!chip) return;
  const [startYear, startMonth] = chip.dataset.careerSince.split('-').map(Number);
  const now = new Date();
  const months = (now.getFullYear() - startYear) * 12 + (now.getMonth() + 1 - startMonth) + 1;
  if (!(months > 0)) return;
  const years = Math.floor(months / 12);
  const rest = months % 12;
  chip.textContent = '경력 ' + [years ? years + '년' : '', rest ? rest + '개월' : ''].filter(Boolean).join(' ');
})();
