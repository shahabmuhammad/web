export const PRICES: Record<string, number> = { discovery: 2500, mvp: 15000, dedicated: 4500, ragPoc: 8000, wordpress: 3000, hourly: 35 };
const RATES: Record<string, number> = { USD:1, EUR:.92, GBP:.79, AED:3.6725, SAR:3.75, PKR:280 };
const SYMBOLS: Record<string,string> = { USD:'US$', EUR:'€', GBP:'£', AED:'AED ', SAR:'SAR ', PKR:'PKR ' };
export function formatPrice(amount:number,currency='USD') { const c=RATES[currency]?currency:'USD'; const raw=amount*RATES[c]; const step=amount<100?1:['AED','SAR'].includes(c)?100:c==='PKR'?10000:100; return SYMBOLS[c]+(Math.round(raw/step)*step).toLocaleString('en-US'); }
