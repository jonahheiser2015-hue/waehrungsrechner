let kurs = null;


const apiUrl = 'https://api.frankfurter.dev/v2/rate/eur/usd';

fetch(apiUrl)
  .then(res => res.json())
  .then(data => {
    kurs = data.rate;
    console.log('Kurs erfolgreich geladen:', kurs);
  })
  .catch(err => console.error('Fehler beim Laden:', err));

function calc() {
  if (!kurs) {
    alert('Kurs wird noch geladen, bitte kurz warten.');
    return;
  }

  let euro = parseFloat(euroField.value.replace(',', '.'));
  
  if (isNaN(euro)) {
    usd.value = '';
    return;
  }

  let result = euro * kurs;
  usd.value = result.toFixed(2).replace('.', ',');
}
