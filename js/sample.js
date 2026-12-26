// Example life of the shop for the sample: orders, sales in the shop, requests. All people here are made up.
import { buildOrder, deliveryClock, SLOTS } from './shared.js';

export function fillSample(d, placeOrder) {
  const now = Date.now(), DAY = 86400000, clock = deliveryClock();
  const find = (ru) => d.products.find((p) => p.name_ru === ru);
  const line = ([ru, size, tone, qty = 1]) => {
    const p = find(ru), c = tone ? p.colors.find((x) => x.name_ru === tone) : p.colors[0];
    const key = `${c?.hex ?? ''}|${size ?? ''}`;
    if ((p.stock[key] || 0) < qty + 1) p.stock[key] = (p.stock[key] || 0) + qty; // the number shown to the buyer stays as in the list
    return { id: p.id, size: size ?? null, color: c?.hex ?? null, qty };
  };
  // [days ago, buyer, name, items, status, paid, more]
  const list = [
    [26, 11, 'Малика', [['Платье-комбинация', 'M', 'Чёрный']], 'done', true, { rate: [5, 'Zo‘r, rahmat!'] }],
    [21, 12, 'Нигора', [['Свободный жакет в полоску', 'M'], ['Юбка-шорты', 'M']], 'done', true, { rate: [5, 'Костюм сел отлично'] }],
    [17, 13, 'Севара', [['Пушистая шуба', 'M']], 'done', true, { zone: 1 }],
    [13, 14, 'Азиза', [['Джинсовая рубашка', 'S'], ['Прямые джинсы', 'M']], 'done', true, { rate: [4, 'Всё хорошо, доставка на день позже'] }],
    [9, 15, 'Лола', [['Платье в рубчик с воланом', 'M', 'Коричневый'], ['Серьги-цветы']], 'done', true, { pickup: true }],
    [6, 16, 'Камила', [['Свободная парка', 'L']], 'canceled', false, {}],
    [4, 1, 'Гость', [['Вечернее платье с драпировкой', 'M'], ['Серьги-цветы']], 'done', true, {}],
    [2, 17, 'Дилноза', [['Длинное пальто с жилеткой', 'S']], 'shipping', true, { zone: 1, promo: 'START10' }],
    [1, 1, 'Гость', [['Свитер с косами', 'M']], 'shipping', false, {}],
    [0.3, 18, 'Зарина', [['Белая свободная блузка', 'L'], ['Длинная чёрная юбка', 'L-XL']], 'accepted', false, {}],
    [0.1, 19, 'Мадина', [['Двойка с цветами: топ и юбка', 'S', 'Красный']], 'new', false, {}],
    [0.03, 20, 'Шахноза', [['Шляпа-панама', null, 'Чёрный'], ['Носки', null, 'Бордовый', 2]], 'new', false, { pickup: true }],
  ];
  list.forEach(([ago, who, name, items, status, paid, m], n) => {
    const at = new Date(now - ago * DAY).toISOString(), promo = d.promos.find((x) => x.code === m.promo) || null;
    const body = {
      lang: n % 2 ? 'ru' : 'uz', items: items.map(line),
      customer: {
        name: who === 1 ? name : `${name} (пример)`, phone: `+9989000000${10 + n}`, delivery: m.pickup ? 'pickup' : 'courier', payment: 'cash', promo: m.promo || '',
        address: m.zone ? 'Самарканд, пример адреса' : 'Ташкент, пример адреса', zone: d.settings.zones[m.zone || 0].id, date: clock.tomorrow, slot: SLOTS[n % SLOTS.length],
      },
    };
    const { order: o } = placeOrder(d, buildOrder(d.products, d.settings, body, clock, promo), { id: who });
    const live = status === 'new' || status === 'accepted' || status === 'shipping';
    Object.assign(o, { created_at: at, status, paid, paid_at: paid ? at : null, tg_username: '' });
    if (o.delivery_date && !live) o.delivery_date = new Date(now - (ago - 1) * DAY + 5 * 3600000).toISOString().slice(0, 10);
    if (status === 'shipping') o.courier = { name: 'Жасур (пример)', phone: '+998900000099' };
    if (status === 'canceled') { o.canceled_by = 'buyer'; o.stock_returned = true; }
    if (m.rate) Object.assign(o, { rating: m.rate[0], rating_comment: m.rate[1], rated_at: at });
  });
  // sold in the shop itself
  [['Лонгслив на пуговицах', 'S-M', 0.2], ['Браслет с крупной бусиной', null, 1.2], ['Прямые джинсы', 'L', 3.1]].forEach(([ru, size, ago]) => {
    const p = find(ru), c = p.colors[0];
    d.sales.unshift({
      id: ++d.seq.sale, created_at: new Date(now - ago * DAY).toISOString(), product_id: p.id, name_uz: p.name_uz, name_ru: p.name_ru, vkey: `${c.hex}|${size ?? ''}`,
      color: { hex: c.hex, name_uz: c.name_uz, name_ru: c.name_ru }, size, qty: 1, price: p.price, took_stock: false, sold_by: 1, nonce: `sample-${ru}`, canceled_at: null,
    });
  });
  const dress = find('Свободное платье без рукавов');
  d.waits = dress.sizes.map((z) => ({ id: dress.id, key: `${dress.colors[0].hex}|${z}` })).slice(1);
}
