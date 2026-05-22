let current = 0;
      const slides = document.querySelectorAll(".slide");
      const dots = document.querySelectorAll(".dot");

      function goToSlide(n) {
        slides[current].classList.remove("active");
        dots[current].classList.remove("active");
        current = n;
        slides[current].classList.add("active");
        dots[current].classList.add("active");
      }

      setInterval(() => {
        goToSlide((current + 1) % slides.length);
      }, 4000);
      const rates = {
  USD: 1.6940,
  EUR: 1.9581,
  RUB: 0.0206,
  GBP: 2.2649,
  AZN: 1.0000
};

let fromCurrency = 'USD';
let toCurrency = 'AZN';

function calculate() {
  const amount = parseFloat(document.getElementById('fromAmount').value) || 0;
  const fromRate = rates[fromCurrency];
  const toRate = rates[toCurrency];
  const result = (amount * fromRate) / toRate;
  document.getElementById('toAmount').value = result.toFixed(4);
}

function openDropdown(side) {
  const id = side === 'from' ? 'fromDropdown' : 'toDropdown';
  const otherId = side === 'from' ? 'toDropdown' : 'fromDropdown';
  document.getElementById(otherId).classList.remove('open');
  document.getElementById(id).classList.toggle('open');
  event.stopPropagation();
}

function selectCurrency(side, code, flag) {
  if (side === 'from') {
    fromCurrency = code;
    document.getElementById('fromCode').textContent = code;
    document.getElementById('fromFlag').src = `https://flagcdn.com/w40/${flag}.png`;
    document.getElementById('fromDropdown').classList.remove('open');
  } else {
    toCurrency = code;
    document.getElementById('toCode').textContent = code;
    document.getElementById('toFlag').src = `https://flagcdn.com/w40/${flag}.png`;
    document.getElementById('toDropdown').classList.remove('open');
  }
  calculate();
}

function swapCurrencies() {
  [fromCurrency, toCurrency] = [toCurrency, fromCurrency];

  document.getElementById('fromCode').textContent = fromCurrency;
  document.getElementById('toCode').textContent = toCurrency;

  const flagMap = { USD: 'us', EUR: 'eu', RUB: 'ru', GBP: 'gb', AZN: 'az' };
  document.getElementById('fromFlag').src = `https://flagcdn.com/w40/${flagMap[fromCurrency]}.png`;
  document.getElementById('toFlag').src = `https://flagcdn.com/w40/${flagMap[toCurrency]}.png`;

  calculate();
}

// Dropdown seçim hadisəsi
document.querySelectorAll('.currency-option').forEach(option => {
  option.addEventListener('click', function(e) {
    e.stopPropagation();
    const code = this.dataset.code;
    const flag = this.dataset.flag;
    const side = this.closest('#fromDropdown') ? 'from' : 'to';
    selectCurrency(side, code, flag);
  });
});

// Input dəyişdikdə hesabla
document.getElementById('fromAmount').addEventListener('input', calculate);

// Kənara kliklədikdə dropdown-ları bağla
document.addEventListener('click', () => {
  document.querySelectorAll('.currency-dropdown').forEach(d => d.classList.remove('open'));
});

// Səhifə yüklənəndə hesabla
calculate();