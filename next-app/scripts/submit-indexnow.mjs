const HOST = 'cakeconnection.in';
const KEY = 'c9b7f4a28e1d49c6a3b5e8f021d47a9c';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const URL_LIST = [
  `https://${HOST}/`,
  `https://${HOST}/online-cake-delivery-vadodara`,
  `https://${HOST}/best-cake-shop-vadodara`,
  `https://${HOST}/cakes/vadodara`,
  `https://${HOST}/cakes/vadodara/manjalpur`,
  `https://${HOST}/cakes/vadodara/alkapuri`,
  `https://${HOST}/cakes/vadodara/gotri`,
  `https://${HOST}/same-day-cake-delivery-vadodara`,
  `https://${HOST}/eggless-cake-delivery-vadodara`,
  `https://${HOST}/birthday-cake-vadodara`,
  `https://${HOST}/anniversary-cake-vadodara`,
  `https://${HOST}/photo-cake-vadodara`,
  `https://${HOST}/1st-birthday-cake-vadodara`,
  `https://${HOST}/chocolate-cake-vadodara`,
  `https://${HOST}/red-velvet-cake-vadodara`,
  `https://${HOST}/designer-cake-vadodara`,
  `https://${HOST}/flowers/vadodara`,
  `https://${HOST}/delivery-areas`,
];

async function submit() {
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: HOST,
      key: KEY,
      keyLocation: KEY_LOCATION,
      urlList: URL_LIST,
    }),
  });
  const text = await res.text();
  console.log(`IndexNow status: ${res.status}`, text || '(accepted)');
  if (!res.ok) process.exit(1);
}

submit().catch((err) => {
  console.error('IndexNow error:', err);
  process.exit(1);
});
