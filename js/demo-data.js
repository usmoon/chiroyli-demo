// The goods of the shop for the demo (made by new-shop.mjs out of shop.json; the live shop takes them from its database).
const D = {
 "categories": [
  {
   "id": 1,
   "name_uz": "Ustki kiyim",
   "name_ru": "Верхняя одежда",
   "sort": 0,
   "visible": true,
   "size_chart": "O‘lcham / Размер | RU | Ko‘krak, sm / Грудь, см | Bel, sm / Талия, см | Son, sm / Бёдра, см\nXS | 42 | 84 | 64 | 92\nS | 44 | 88 | 68 | 96\nM | 46 | 92 | 72 | 100\nL | 48 | 96 | 76 | 104\nXL | 50 | 100 | 80 | 108\nXXL | 52 | 104 | 84 | 112\nXXXL | 54 | 108 | 88 | 116"
  },
  {
   "id": 2,
   "name_uz": "Ko‘ylaklar",
   "name_ru": "Платья",
   "sort": 1,
   "visible": true,
   "size_chart": "O‘lcham / Размер | RU | Ko‘krak, sm / Грудь, см | Bel, sm / Талия, см | Son, sm / Бёдра, см\nXS | 42 | 84 | 64 | 92\nS | 44 | 88 | 68 | 96\nM | 46 | 92 | 72 | 100\nL | 48 | 96 | 76 | 104\nXL | 50 | 100 | 80 | 108\nXXL | 52 | 104 | 84 | 112\nXXXL | 54 | 108 | 88 | 116"
  },
  {
   "id": 3,
   "name_uz": "To‘plamlar",
   "name_ru": "Двойки",
   "sort": 2,
   "visible": true,
   "size_chart": "O‘lcham / Размер | RU | Ko‘krak, sm / Грудь, см | Bel, sm / Талия, см | Son, sm / Бёдра, см\nXS | 42 | 84 | 64 | 92\nS | 44 | 88 | 68 | 96\nM | 46 | 92 | 72 | 100\nL | 48 | 96 | 76 | 104\nXL | 50 | 100 | 80 | 108\nXXL | 52 | 104 | 84 | 112\nXXXL | 54 | 108 | 88 | 116"
  },
  {
   "id": 4,
   "name_uz": "Jaketlar",
   "name_ru": "Жакеты и жилеты",
   "sort": 3,
   "visible": true,
   "size_chart": "O‘lcham / Размер | RU | Ko‘krak, sm / Грудь, см | Bel, sm / Талия, см | Son, sm / Бёдра, см\nXS | 42 | 84 | 64 | 92\nS | 44 | 88 | 68 | 96\nM | 46 | 92 | 72 | 100\nL | 48 | 96 | 76 | 104\nXL | 50 | 100 | 80 | 108\nXXL | 52 | 104 | 84 | 112\nXXXL | 54 | 108 | 88 | 116"
  },
  {
   "id": 5,
   "name_uz": "Bluzka va sviterlar",
   "name_ru": "Блузки и свитеры",
   "sort": 4,
   "visible": true,
   "size_chart": "O‘lcham / Размер | RU | Ko‘krak, sm / Грудь, см | Bel, sm / Талия, см | Son, sm / Бёдра, см\nXS | 42 | 84 | 64 | 92\nS | 44 | 88 | 68 | 96\nM | 46 | 92 | 72 | 100\nL | 48 | 96 | 76 | 104\nXL | 50 | 100 | 80 | 108\nXXL | 52 | 104 | 84 | 112\nXXXL | 54 | 108 | 88 | 116"
  },
  {
   "id": 6,
   "name_uz": "Yubka va jinsilar",
   "name_ru": "Юбки и джинсы",
   "sort": 5,
   "visible": true,
   "size_chart": "O‘lcham / Размер | RU | Ko‘krak, sm / Грудь, см | Bel, sm / Талия, см | Son, sm / Бёдра, см\nXS | 42 | 84 | 64 | 92\nS | 44 | 88 | 68 | 96\nM | 46 | 92 | 72 | 100\nL | 48 | 96 | 76 | 104\nXL | 50 | 100 | 80 | 108\nXXL | 52 | 104 | 84 | 112\nXXXL | 54 | 108 | 88 | 116"
  },
  {
   "id": 7,
   "name_uz": "Aksessuarlar",
   "name_ru": "Аксессуары",
   "sort": 6,
   "visible": true,
   "size_chart": ""
  }
 ],
 "products": [
  {
   "id": 57,
   "category_id": 1,
   "name_uz": "Nimchali uzun palto",
   "name_ru": "Длинное пальто с жилеткой",
   "desc_uz": "Nimcha to‘plamda. L o‘lchamga ham to‘g‘ri keladi.",
   "desc_ru": "Жилетка в комплекте. На L тоже подходит.",
   "price": 1450000,
   "old_price": null,
   "sale_until": null,
   "sizes": [
    "S",
    "M"
   ],
   "colors": [
    {
     "hex": "#42444c",
     "name_uz": "Grafit",
     "name_ru": "Графит",
     "photos": [
      "%BASE%photos/17963_0.jpg",
      "%BASE%photos/17963_2.jpg",
      "%BASE%photos/17963_1.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/17963_0.jpg",
    "%BASE%photos/17963_2.jpg",
    "%BASE%photos/17963_1.jpg"
   ],
   "model_photos": [
    "%BASE%photos/17963_0.jpg",
    "%BASE%photos/17963_2.jpg",
    "%BASE%photos/17963_1.jpg"
   ],
   "is_new": true,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#42444c|S": 2,
    "#42444c|M": 5
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 56,
   "category_id": 2,
   "name_uz": "Burmali oqshom ko‘ylagi",
   "name_ru": "Вечернее платье с драпировкой",
   "desc_uz": "Baland yoqa, uzun yeng, yon tomonda shleyf.",
   "desc_ru": "Высокий ворот, длинный рукав, шлейф сбоку.",
   "price": 700000,
   "old_price": null,
   "sale_until": null,
   "sizes": [
    "M",
    "L"
   ],
   "colors": [
    {
     "hex": "#19191c",
     "name_uz": "Qora",
     "name_ru": "Чёрный",
     "photos": [
      "%BASE%photos/18052_0.jpg",
      "%BASE%photos/18052_1.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/18052_0.jpg",
    "%BASE%photos/18052_1.jpg"
   ],
   "model_photos": [
    "%BASE%photos/18052_0.jpg",
    "%BASE%photos/18052_1.jpg"
   ],
   "is_new": true,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#19191c|M": 1,
    "#19191c|L": 4
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 55,
   "category_id": 5,
   "name_uz": "Shaffof bluzka",
   "name_ru": "Прозрачная блузка",
   "desc_uz": "Yoqasi va yenglari burmali.",
   "desc_ru": "Рюши на вороте и рукавах.",
   "price": 340000,
   "old_price": 570000,
   "sale_until": "2026-12-31",
   "sizes": [
    "S",
    "M",
    "L"
   ],
   "colors": [
    {
     "hex": "#efe6d8",
     "name_uz": "Sutrang",
     "name_ru": "Молочный",
     "photos": [
      "%BASE%photos/18080c.jpg",
      "%BASE%photos/18022c.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/18080c.jpg",
    "%BASE%photos/18022c.jpg"
   ],
   "model_photos": [
    "%BASE%photos/18080c.jpg",
    "%BASE%photos/18022c.jpg"
   ],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#efe6d8|S": 0,
    "#efe6d8|M": 8,
    "#efe6d8|L": 2
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 54,
   "category_id": 3,
   "name_uz": "Gulli to‘plam: top va yubka",
   "name_ru": "Двойка с цветами: топ и юбка",
   "desc_uz": "Kalta top va burmali mini yubka.",
   "desc_ru": "Короткий топ и мини-юбка с воланами.",
   "price": 390000,
   "old_price": 650000,
   "sale_until": "2026-12-31",
   "sizes": [
    "S",
    "M",
    "L"
   ],
   "colors": [
    {
     "hex": "#c43833",
     "name_uz": "Qizil",
     "name_ru": "Красный",
     "photos": [
      "%BASE%photos/17609_0.jpg"
     ]
    },
    {
     "hex": "#19191c",
     "name_uz": "Qora",
     "name_ru": "Чёрный",
     "photos": [
      "%BASE%photos/17548_0.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/17609_0.jpg",
    "%BASE%photos/17548_0.jpg"
   ],
   "model_photos": [
    "%BASE%photos/17609_0.jpg",
    "%BASE%photos/17548_0.jpg"
   ],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#c43833|S": 3,
    "#c43833|M": 1,
    "#c43833|L": 0,
    "#19191c|S": 0,
    "#19191c|M": 6,
    "#19191c|L": 2
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 53,
   "category_id": 1,
   "name_uz": "Mo‘ynali shuba",
   "name_ru": "Пушистая шуба",
   "desc_uz": "Keng bichim.",
   "desc_ru": "Свободный крой.",
   "price": 900000,
   "old_price": null,
   "sale_until": null,
   "sizes": [
    "S",
    "M",
    "L",
    "XL"
   ],
   "colors": [
    {
     "hex": "#432a22",
     "name_uz": "Shokoladrang",
     "name_ru": "Шоколадный",
     "photos": [
      "%BASE%photos/17905_0.jpg",
      "%BASE%photos/17905_1.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/17905_0.jpg",
    "%BASE%photos/17905_1.jpg"
   ],
   "model_photos": [
    "%BASE%photos/17905_0.jpg",
    "%BASE%photos/17905_1.jpg"
   ],
   "is_new": true,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#432a22|S": 6,
    "#432a22|M": 2,
    "#432a22|L": 0,
    "#432a22|XL": 8
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 52,
   "category_id": 1,
   "name_uz": "Keng parka",
   "name_ru": "Свободная парка",
   "desc_uz": "Old tomonida cho‘ntaklari bor.",
   "desc_ru": "Накладные карманы.",
   "price": 800000,
   "old_price": null,
   "sale_until": null,
   "sizes": [
    "S",
    "M",
    "L",
    "XL",
    "XXL"
   ],
   "colors": [
    {
     "hex": "#19191c",
     "name_uz": "Qora",
     "name_ru": "Чёрный",
     "photos": [
      "%BASE%photos/17989_0.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/17989_0.jpg"
   ],
   "model_photos": [
    "%BASE%photos/17989_0.jpg"
   ],
   "is_new": true,
   "fit": "large",
   "track_stock": true,
   "stock": {
    "#19191c|S": 5,
    "#19191c|M": 1,
    "#19191c|L": 7,
    "#19191c|XL": 0,
    "#19191c|XXL": 3
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 51,
   "category_id": 1,
   "name_uz": "Charm ko‘rinishli jaket",
   "name_ru": "Жакет под кожу",
   "desc_uz": "Beli tor, yelkasi keng bichim.",
   "desc_ru": "Приталенный, с широкими плечами.",
   "price": 970000,
   "old_price": null,
   "sale_until": null,
   "sizes": [
    "S",
    "M"
   ],
   "colors": [
    {
     "hex": "#19191c",
     "name_uz": "Qora",
     "name_ru": "Чёрный",
     "photos": [
      "%BASE%photos/17929_0.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/17929_0.jpg"
   ],
   "model_photos": [
    "%BASE%photos/17929_0.jpg"
   ],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#19191c|S": 4,
    "#19191c|M": 1
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 50,
   "category_id": 2,
   "name_uz": "Payetkali uzun ko‘ylak",
   "name_ru": "Длинное платье с пайетками",
   "desc_uz": "Bir yelkasi ochiq, uzun yengli.",
   "desc_ru": "Открытое плечо, длинный рукав.",
   "price": 700000,
   "old_price": null,
   "sale_until": null,
   "sizes": [
    "S",
    "M",
    "L"
   ],
   "colors": [
    {
     "hex": "#624032",
     "name_uz": "Jigarrang",
     "name_ru": "Коричневый",
     "photos": [
      "%BASE%photos/sequin.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/sequin.jpg"
   ],
   "model_photos": [],
   "is_new": true,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#624032|S": 8,
    "#624032|M": 2,
    "#624032|L": 5
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 49,
   "category_id": 1,
   "name_uz": "Uzun qora palto",
   "name_ru": "Длинное чёрное пальто",
   "desc_uz": "L o‘lchamga ham to‘g‘ri keladi.",
   "desc_ru": "На L тоже подходит.",
   "price": 1450000,
   "old_price": null,
   "sale_until": null,
   "sizes": [
    "S",
    "M"
   ],
   "colors": [
    {
     "hex": "#19191c",
     "name_uz": "Qora",
     "name_ru": "Чёрный",
     "photos": [
      "%BASE%photos/17754_0.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/17754_0.jpg"
   ],
   "model_photos": [
    "%BASE%photos/17754_0.jpg"
   ],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#19191c|S": 0,
    "#19191c|M": 3
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 48,
   "category_id": 1,
   "name_uz": "Keng trench",
   "name_ru": "Свободный тренч",
   "desc_uz": "Keng bichim.",
   "desc_ru": "Свободный крой.",
   "price": 1200000,
   "old_price": null,
   "sale_until": null,
   "sizes": [
    "S",
    "M",
    "L",
    "XL",
    "XXL"
   ],
   "colors": [
    {
     "hex": "#d3b699",
     "name_uz": "Bej",
     "name_ru": "Бежевый",
     "photos": [
      "%BASE%photos/17748_1.jpg",
      "%BASE%photos/17748_0.jpg",
      "%BASE%photos/17908_0.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/17748_1.jpg",
    "%BASE%photos/17748_0.jpg",
    "%BASE%photos/17908_0.jpg"
   ],
   "model_photos": [
    "%BASE%photos/17748_1.jpg",
    "%BASE%photos/17748_0.jpg",
    "%BASE%photos/17908_0.jpg"
   ],
   "is_new": false,
   "fit": "large",
   "track_stock": true,
   "stock": {
    "#d3b699|S": 2,
    "#d3b699|M": 0,
    "#d3b699|L": 8,
    "#d3b699|XL": 2,
    "#d3b699|XXL": 5
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 47,
   "category_id": 1,
   "name_uz": "Qizil trench",
   "name_ru": "Красный тренч",
   "desc_uz": "Keng bichim.",
   "desc_ru": "Свободный крой.",
   "price": 1200000,
   "old_price": null,
   "sale_until": null,
   "sizes": [
    "S",
    "M",
    "L",
    "XL",
    "XXL"
   ],
   "colors": [
    {
     "hex": "#c43833",
     "name_uz": "Qizil",
     "name_ru": "Красный",
     "photos": [
      "%BASE%photos/17775_1.jpg",
      "%BASE%photos/17775_2.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/17775_1.jpg",
    "%BASE%photos/17775_2.jpg"
   ],
   "model_photos": [
    "%BASE%photos/17775_1.jpg",
    "%BASE%photos/17775_2.jpg"
   ],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#c43833|S": 1,
    "#c43833|M": 7,
    "#c43833|L": 0,
    "#c43833|XL": 3,
    "#c43833|XXL": 4
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 46,
   "category_id": 1,
   "name_uz": "Kamarli uzun trench",
   "name_ru": "Тренч в пол с поясом",
   "desc_uz": "Keng bichim.",
   "desc_ru": "Свободный крой.",
   "price": 950000,
   "old_price": null,
   "sale_until": null,
   "sizes": [
    "S",
    "M",
    "L",
    "XL",
    "XXL"
   ],
   "colors": [
    {
     "hex": "#bc7738",
     "name_uz": "Karamel",
     "name_ru": "Карамельный",
     "photos": [
      "%BASE%photos/17766_0.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/17766_0.jpg"
   ],
   "model_photos": [
    "%BASE%photos/17766_0.jpg"
   ],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#bc7738|S": 1,
    "#bc7738|M": 6,
    "#bc7738|L": 2,
    "#bc7738|XL": 0,
    "#bc7738|XXL": 8
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 45,
   "category_id": 1,
   "name_uz": "Mo‘yna yoqali bomber",
   "name_ru": "Бомбер с меховым воротником",
   "desc_uz": "Kalta bichim, yoqasi och rangli.",
   "desc_ru": "Короткий, со светлым воротником.",
   "price": 600000,
   "old_price": null,
   "sale_until": null,
   "sizes": [
    "S",
    "M",
    "L"
   ],
   "colors": [
    {
     "hex": "#432a22",
     "name_uz": "Shokoladrang",
     "name_ru": "Шоколадный",
     "photos": [
      "%BASE%photos/17921_2.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/17921_2.jpg"
   ],
   "model_photos": [
    "%BASE%photos/17921_2.jpg"
   ],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#432a22|S": 2,
    "#432a22|M": 5,
    "#432a22|L": 1
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 44,
   "category_id": 4,
   "name_uz": "Tik yoqali jaket",
   "name_ru": "Жакет с воротником-стойкой",
   "desc_uz": "Beli tor, etagi kengaygan.",
   "desc_ru": "Приталенный, расклешён книзу.",
   "price": 450000,
   "old_price": null,
   "sale_until": null,
   "sizes": [
    "S",
    "M",
    "L",
    "XL"
   ],
   "colors": [
    {
     "hex": "#19191c",
     "name_uz": "Qora",
     "name_ru": "Чёрный",
     "photos": [
      "%BASE%photos/17638_0.jpg",
      "%BASE%photos/17673_0.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/17638_0.jpg",
    "%BASE%photos/17673_0.jpg"
   ],
   "model_photos": [
    "%BASE%photos/17638_0.jpg",
    "%BASE%photos/17673_0.jpg"
   ],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#19191c|S": 3,
    "#19191c|M": 4,
    "#19191c|L": 1,
    "#19191c|XL": 6
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 43,
   "category_id": 4,
   "name_uz": "Tugmali ko‘k jaket",
   "name_ru": "Синий жакет на пуговицах",
   "desc_uz": "Tik yoqa, bir qator tugma.",
   "desc_ru": "Воротник-стойка, один ряд пуговиц.",
   "price": 450000,
   "old_price": null,
   "sale_until": null,
   "sizes": [
    "S",
    "M",
    "L",
    "XL"
   ],
   "colors": [
    {
     "hex": "#202c49",
     "name_uz": "To‘q ko‘k",
     "name_ru": "Тёмно-синий",
     "photos": [
      "%BASE%photos/17921_0.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/17921_0.jpg"
   ],
   "model_photos": [
    "%BASE%photos/17921_0.jpg"
   ],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#202c49|S": 0,
    "#202c49|M": 8,
    "#202c49|L": 2,
    "#202c49|XL": 5
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 42,
   "category_id": 4,
   "name_uz": "Yo‘l-yo‘l keng jaket",
   "name_ru": "Свободный жакет в полоску",
   "desc_uz": "Keng bichim.",
   "desc_ru": "Свободный крой.",
   "price": 550000,
   "old_price": null,
   "sale_until": null,
   "sizes": [
    "S",
    "M",
    "L",
    "XL",
    "XXL"
   ],
   "colors": [
    {
     "hex": "#a08274",
     "name_uz": "Kulrang-jigarrang",
     "name_ru": "Тауп",
     "photos": [
      "%BASE%photos/17830_0.jpg",
      "%BASE%photos/17822_0.jpg",
      "%BASE%photos/17675_0.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/17830_0.jpg",
    "%BASE%photos/17822_0.jpg",
    "%BASE%photos/17675_0.jpg"
   ],
   "model_photos": [
    "%BASE%photos/17830_0.jpg",
    "%BASE%photos/17822_0.jpg",
    "%BASE%photos/17675_0.jpg"
   ],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#a08274|S": 7,
    "#a08274|M": 0,
    "#a08274|L": 3,
    "#a08274|XL": 4,
    "#a08274|XXL": 1
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 41,
   "category_id": 4,
   "name_uz": "Keng ko‘k jaket",
   "name_ru": "Свободный синий жакет",
   "desc_uz": "Keng bichim.",
   "desc_ru": "Свободный крой.",
   "price": 550000,
   "old_price": null,
   "sale_until": null,
   "sizes": [
    "S",
    "M",
    "L",
    "XL"
   ],
   "colors": [
    {
     "hex": "#202c49",
     "name_uz": "To‘q ko‘k",
     "name_ru": "Тёмно-синий",
     "photos": [
      "%BASE%photos/17589c.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/17589c.jpg"
   ],
   "model_photos": [
    "%BASE%photos/17589c.jpg"
   ],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#202c49|S": 6,
    "#202c49|M": 2,
    "#202c49|L": 0,
    "#202c49|XL": 8
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 40,
   "category_id": 4,
   "name_uz": "Baland yoqali nimcha",
   "name_ru": "Жилетка с высоким воротом",
   "desc_uz": "Keng bichim.",
   "desc_ru": "Свободный крой.",
   "price": 450000,
   "old_price": null,
   "sale_until": null,
   "sizes": [
    "S",
    "M",
    "L"
   ],
   "colors": [
    {
     "hex": "#42444c",
     "name_uz": "Grafit",
     "name_ru": "Графит",
     "photos": [
      "%BASE%photos/17641_0.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/17641_0.jpg"
   ],
   "model_photos": [
    "%BASE%photos/17641_0.jpg"
   ],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#42444c|S": 5,
    "#42444c|M": 1,
    "#42444c|L": 7
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 39,
   "category_id": 3,
   "name_uz": "Kamarli to‘plam: kofta va shim",
   "name_ru": "Двойка с поясом: кофта и брюки",
   "desc_uz": "Keng bichim.",
   "desc_ru": "Свободный крой.",
   "price": 580000,
   "old_price": null,
   "sale_until": null,
   "sizes": [
    "S",
    "M",
    "L"
   ],
   "colors": [
    {
     "hex": "#432a22",
     "name_uz": "Shokoladrang",
     "name_ru": "Шоколадный",
     "photos": [
      "%BASE%photos/17925_0.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/17925_0.jpg"
   ],
   "model_photos": [
    "%BASE%photos/17925_0.jpg"
   ],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#432a22|S": 4,
    "#432a22|M": 1,
    "#432a22|L": 6
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 38,
   "category_id": 3,
   "name_uz": "Baskali to‘plam: bluzka va yubka",
   "name_ru": "Двойка с баской: блузка и юбка",
   "desc_uz": "Baskali bluzka va uzun yubka.",
   "desc_ru": "Блузка с баской и длинная юбка.",
   "price": 550000,
   "old_price": null,
   "sale_until": null,
   "sizes": [
    "S",
    "M"
   ],
   "colors": [
    {
     "hex": "#efe6d8",
     "name_uz": "Sutrang",
     "name_ru": "Молочный",
     "photos": [
      "%BASE%photos/17978_0.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/17978_0.jpg"
   ],
   "model_photos": [
    "%BASE%photos/17978_0.jpg"
   ],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#efe6d8|S": 8,
    "#efe6d8|M": 2
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 37,
   "category_id": 3,
   "name_uz": "Kamarli ko‘ylak-to‘plam",
   "name_ru": "Рубашка с юбкой и ремнём",
   "desc_uz": "Keng ko‘ylak va mini yubka.",
   "desc_ru": "Свободная рубашка и мини-юбка.",
   "price": 650000,
   "old_price": null,
   "sale_until": null,
   "sizes": [
    "S",
    "M",
    "L"
   ],
   "colors": [
    {
     "hex": "#432a22",
     "name_uz": "Shokoladrang",
     "name_ru": "Шоколадный",
     "photos": [
      "%BASE%photos/17647_0.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/17647_0.jpg"
   ],
   "model_photos": [
    "%BASE%photos/17647_0.jpg"
   ],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#432a22|S": 0,
    "#432a22|M": 3,
    "#432a22|L": 4
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 36,
   "category_id": 3,
   "name_uz": "Nuqtali to‘plam: top va yubka",
   "name_ru": "Двойка в горошек: топ и юбка",
   "desc_uz": "Yengi hajmli top va mini yubka.",
   "desc_ru": "Топ с объёмным рукавом и мини-юбка.",
   "price": 650000,
   "old_price": null,
   "sale_until": null,
   "sizes": [
    "S",
    "M",
    "L"
   ],
   "colors": [
    {
     "hex": "#e3a9b4",
     "name_uz": "Pushti",
     "name_ru": "Розовый",
     "photos": [
      "%BASE%photos/17475_0.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/17475_0.jpg"
   ],
   "model_photos": [
    "%BASE%photos/17475_0.jpg"
   ],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#e3a9b4|S": 2,
    "#e3a9b4|M": 0,
    "#e3a9b4|L": 8
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 35,
   "category_id": 3,
   "name_uz": "Yozgi to‘plam: top va shim",
   "name_ru": "Летняя двойка: топ и брюки",
   "desc_uz": "Yupqa tasmali, qatlamli etak.",
   "desc_ru": "На тонких бретелях, многослойный низ.",
   "price": 1250000,
   "old_price": null,
   "sale_until": null,
   "sizes": [
    "M"
   ],
   "colors": [
    {
     "hex": "#f6f5ed",
     "name_uz": "Oq",
     "name_ru": "Белый",
     "photos": [
      "%BASE%photos/17352_0.jpg",
      "%BASE%photos/17352_2.jpg"
     ]
    },
    {
     "hex": "#90badf",
     "name_uz": "Havorang",
     "name_ru": "Голубой",
     "photos": [
      "%BASE%photos/17352_1.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/17352_0.jpg",
    "%BASE%photos/17352_2.jpg",
    "%BASE%photos/17352_1.jpg"
   ],
   "model_photos": [
    "%BASE%photos/17352_0.jpg",
    "%BASE%photos/17352_2.jpg",
    "%BASE%photos/17352_1.jpg"
   ],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#f6f5ed|M": 1,
    "#90badf|M": 7
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 34,
   "category_id": 3,
   "name_uz": "Yumshoq to‘plam: kofta va shim",
   "name_ru": "Мягкая двойка: кофта и брюки",
   "desc_uz": "Uzun yeng, keng shim.",
   "desc_ru": "Длинный рукав, широкие брюки.",
   "price": 650000,
   "old_price": null,
   "sale_until": null,
   "sizes": [
    "S",
    "M",
    "L"
   ],
   "colors": [
    {
     "hex": "#e3a9b4",
     "name_uz": "Pushti",
     "name_ru": "Розовый",
     "photos": [
      "%BASE%photos/17349_0.jpg",
      "%BASE%photos/17349_1.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/17349_0.jpg",
    "%BASE%photos/17349_1.jpg"
   ],
   "model_photos": [
    "%BASE%photos/17349_0.jpg",
    "%BASE%photos/17349_1.jpg"
   ],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#e3a9b4|S": 1,
    "#e3a9b4|M": 6,
    "#e3a9b4|L": 2
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 33,
   "category_id": 3,
   "name_uz": "Plyaj to‘plami: top va yubka",
   "name_ru": "Пляжная двойка: топ и юбка",
   "desc_uz": "Bog‘ichli top va yirtmochli uzun yubka.",
   "desc_ru": "Топ на завязке и длинная юбка с разрезом.",
   "price": 480000,
   "old_price": null,
   "sale_until": null,
   "sizes": [
    "S",
    "M",
    "L"
   ],
   "colors": [
    {
     "hex": "#f6f5ed",
     "name_uz": "Oq",
     "name_ru": "Белый",
     "photos": [
      "%BASE%photos/17565_0.jpg"
     ]
    },
    {
     "hex": "#e5c14c",
     "name_uz": "Sariq",
     "name_ru": "Жёлтый",
     "photos": [
      "%BASE%photos/17565_1.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/17565_0.jpg",
    "%BASE%photos/17565_1.jpg"
   ],
   "model_photos": [
    "%BASE%photos/17565_0.jpg",
    "%BASE%photos/17565_1.jpg"
   ],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#f6f5ed|S": 2,
    "#f6f5ed|M": 5,
    "#f6f5ed|L": 1,
    "#e5c14c|S": 7,
    "#e5c14c|M": 0,
    "#e5c14c|L": 3
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 32,
   "category_id": 2,
   "name_uz": "Etagi burmali trikotaj ko‘ylak",
   "name_ru": "Платье в рубчик с воланом",
   "desc_uz": "Yengsiz.",
   "desc_ru": "Без рукавов.",
   "price": 450000,
   "old_price": null,
   "sale_until": null,
   "sizes": [
    "S",
    "M",
    "L"
   ],
   "colors": [
    {
     "hex": "#202c49",
     "name_uz": "To‘q ko‘k",
     "name_ru": "Тёмно-синий",
     "photos": [
      "%BASE%photos/17835_2.jpg",
      "%BASE%photos/17869_0.jpg"
     ]
    },
    {
     "hex": "#624032",
     "name_uz": "Jigarrang",
     "name_ru": "Коричневый",
     "photos": [
      "%BASE%photos/17869_2c.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/17835_2.jpg",
    "%BASE%photos/17869_0.jpg",
    "%BASE%photos/17869_2c.jpg"
   ],
   "model_photos": [
    "%BASE%photos/17835_2.jpg",
    "%BASE%photos/17869_0.jpg",
    "%BASE%photos/17869_2c.jpg"
   ],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#202c49|S": 3,
    "#202c49|M": 4,
    "#202c49|L": 1,
    "#624032|S": 6,
    "#624032|M": 2,
    "#624032|L": 0
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 31,
   "category_id": 2,
   "name_uz": "Kombinatsiya ko‘ylak",
   "name_ru": "Платье-комбинация",
   "desc_uz": "Uzun, yupqa tasmali. XXL gacha.",
   "desc_ru": "Длинное, на тонких бретелях. До XXL.",
   "price": 400000,
   "old_price": null,
   "sale_until": null,
   "sizes": [
    "S",
    "M",
    "L",
    "XL",
    "XXL"
   ],
   "colors": [
    {
     "hex": "#823947",
     "name_uz": "Bordo",
     "name_ru": "Бордовый",
     "photos": [
      "%BASE%photos/17855_2.jpg"
     ]
    },
    {
     "hex": "#624032",
     "name_uz": "Jigarrang",
     "name_ru": "Коричневый",
     "photos": [
      "%BASE%photos/17855_0.jpg"
     ]
    },
    {
     "hex": "#19191c",
     "name_uz": "Qora",
     "name_ru": "Чёрный",
     "photos": [
      "%BASE%photos/17855_1.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/17855_2.jpg",
    "%BASE%photos/17855_0.jpg",
    "%BASE%photos/17855_1.jpg"
   ],
   "model_photos": [
    "%BASE%photos/17855_2.jpg",
    "%BASE%photos/17855_0.jpg",
    "%BASE%photos/17855_1.jpg"
   ],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#823947|S": 0,
    "#823947|M": 8,
    "#823947|L": 2,
    "#823947|XL": 5,
    "#823947|XXL": 1,
    "#624032|S": 7,
    "#624032|M": 0,
    "#624032|L": 3,
    "#624032|XL": 4,
    "#624032|XXL": 1,
    "#19191c|S": 6,
    "#19191c|M": 2,
    "#19191c|L": 0,
    "#19191c|XL": 8,
    "#19191c|XXL": 2
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 30,
   "category_id": 2,
   "name_uz": "Bir yelkali paxta ko‘ylak",
   "name_ru": "Хлопковое платье на одно плечо",
   "desc_uz": "Yupqa paxtadan.",
   "desc_ru": "Из тонкого хлопка.",
   "price": 480000,
   "old_price": null,
   "sale_until": null,
   "sizes": [
    "S",
    "M",
    "L",
    "XL"
   ],
   "colors": [
    {
     "hex": "#e5c14c",
     "name_uz": "Sariq",
     "name_ru": "Жёлтый",
     "photos": [
      "%BASE%photos/17426_0.jpg",
      "%BASE%photos/17426_2.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/17426_0.jpg",
    "%BASE%photos/17426_2.jpg"
   ],
   "model_photos": [
    "%BASE%photos/17426_0.jpg",
    "%BASE%photos/17426_2.jpg"
   ],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#e5c14c|S": 7,
    "#e5c14c|M": 0,
    "#e5c14c|L": 3,
    "#e5c14c|XL": 4
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 29,
   "category_id": 2,
   "name_uz": "Gulli sarafan",
   "name_ru": "Сарафан с цветами",
   "desc_uz": "Uzun, yupqa tasmali.",
   "desc_ru": "Длинный, на тонких бретелях.",
   "price": 450000,
   "old_price": null,
   "sale_until": null,
   "sizes": [
    "S-M",
    "L-XL",
    "XXL"
   ],
   "colors": [
    {
     "hex": "#f6f5ed",
     "name_uz": "Oq",
     "name_ru": "Белый",
     "photos": [
      "%BASE%photos/17360_0.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/17360_0.jpg"
   ],
   "model_photos": [
    "%BASE%photos/17360_0.jpg"
   ],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#f6f5ed|S-M": 6,
    "#f6f5ed|L-XL": 2,
    "#f6f5ed|XXL": 0
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 28,
   "category_id": 2,
   "name_uz": "Yengsiz keng ko‘ylak",
   "name_ru": "Свободное платье без рукавов",
   "desc_uz": "Uzun va yengil bichim.",
   "desc_ru": "Длинное, лёгкого кроя.",
   "price": 450000,
   "old_price": null,
   "sale_until": null,
   "sizes": [
    "XS",
    "S-M",
    "L-XL"
   ],
   "colors": [
    {
     "hex": "#19191c",
     "name_uz": "Qora",
     "name_ru": "Чёрный",
     "photos": [
      "%BASE%photos/17440_0.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/17440_0.jpg"
   ],
   "model_photos": [
    "%BASE%photos/17440_0.jpg"
   ],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#19191c|XS": 0,
    "#19191c|S-M": 0,
    "#19191c|L-XL": 0
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 27,
   "category_id": 5,
   "name_uz": "Naqshli to‘qima sviter",
   "name_ru": "Свитер с косами",
   "desc_uz": "Yoqali, keng bichim.",
   "desc_ru": "С отложным воротником, свободный.",
   "price": 420000,
   "old_price": null,
   "sale_until": null,
   "sizes": [
    "S",
    "M",
    "L"
   ],
   "colors": [
    {
     "hex": "#83838a",
     "name_uz": "Kulrang",
     "name_ru": "Серый",
     "photos": [
      "%BASE%photos/17831_0.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/17831_0.jpg"
   ],
   "model_photos": [
    "%BASE%photos/17831_0.jpg"
   ],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#83838a|S": 4,
    "#83838a|M": 1,
    "#83838a|L": 6
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 26,
   "category_id": 5,
   "name_uz": "To‘qima polo",
   "name_ru": "Вязаное поло",
   "desc_uz": "Ko‘krak cho‘ntagi bor.",
   "desc_ru": "С нагрудным карманом.",
   "price": 420000,
   "old_price": null,
   "sale_until": null,
   "sizes": [
    "S",
    "M",
    "L"
   ],
   "colors": [
    {
     "hex": "#efe6d8",
     "name_uz": "Sutrang",
     "name_ru": "Молочный",
     "photos": [
      "%BASE%photos/17831_1.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/17831_1.jpg"
   ],
   "model_photos": [
    "%BASE%photos/17831_1.jpg"
   ],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#efe6d8|S": 8,
    "#efe6d8|M": 2,
    "#efe6d8|L": 5
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 25,
   "category_id": 5,
   "name_uz": "Yupqa to‘qima kofta",
   "name_ru": "Тонкая вязаная кофта",
   "desc_uz": "Yoqasi keng o‘yilgan.",
   "desc_ru": "Широкий вырез-лодочка.",
   "price": 400000,
   "old_price": null,
   "sale_until": null,
   "sizes": [
    "S",
    "M",
    "L"
   ],
   "colors": [
    {
     "hex": "#432a22",
     "name_uz": "Shokoladrang",
     "name_ru": "Шоколадный",
     "photos": [
      "%BASE%photos/17831_2.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/17831_2.jpg"
   ],
   "model_photos": [
    "%BASE%photos/17831_2.jpg"
   ],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#432a22|S": 0,
    "#432a22|M": 3,
    "#432a22|L": 4
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 24,
   "category_id": 5,
   "name_uz": "Ikki rangli longsliv",
   "name_ru": "Двухцветный лонгслив",
   "desc_uz": "Yenglari to‘q ko‘k.",
   "desc_ru": "Рукава тёмно-синие.",
   "price": 250000,
   "old_price": null,
   "sale_until": null,
   "sizes": [
    "S-M",
    "L",
    "XL"
   ],
   "colors": [
    {
     "hex": "#efe6d8",
     "name_uz": "Sutrang",
     "name_ru": "Молочный",
     "photos": [
      "%BASE%photos/17921_1.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/17921_1.jpg"
   ],
   "model_photos": [
    "%BASE%photos/17921_1.jpg"
   ],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#efe6d8|S-M": 2,
    "#efe6d8|L": 0,
    "#efe6d8|XL": 8
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 23,
   "category_id": 5,
   "name_uz": "Tugmali longsliv",
   "name_ru": "Лонгслив на пуговицах",
   "desc_uz": "Tanaga yopishib turadi.",
   "desc_ru": "Облегающий.",
   "price": 220000,
   "old_price": null,
   "sale_until": null,
   "sizes": [
    "S-M",
    "L-XL",
    "2XL-3XL"
   ],
   "colors": [
    {
     "hex": "#d3b699",
     "name_uz": "Bej",
     "name_ru": "Бежевый",
     "photos": [
      "%BASE%photos/17677_0.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/17677_0.jpg"
   ],
   "model_photos": [
    "%BASE%photos/17677_0.jpg"
   ],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#d3b699|S-M": 1,
    "#d3b699|L-XL": 7,
    "#d3b699|2XL-3XL": 0
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 22,
   "category_id": 5,
   "name_uz": "Yelkasi ochiq longsliv",
   "name_ru": "Лонгслив с открытым плечом",
   "desc_uz": "Yoqasi keng o‘yilgan.",
   "desc_ru": "Широкий вырез.",
   "price": 220000,
   "old_price": null,
   "sale_until": null,
   "sizes": [
    "S-M",
    "L-XL",
    "2XL-3XL"
   ],
   "colors": [
    {
     "hex": "#a08274",
     "name_uz": "Kulrang-jigarrang",
     "name_ru": "Тауп",
     "photos": [
      "%BASE%photos/17677_1.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/17677_1.jpg"
   ],
   "model_photos": [
    "%BASE%photos/17677_1.jpg"
   ],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#a08274|S-M": 1,
    "#a08274|L-XL": 6,
    "#a08274|2XL-3XL": 2
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 21,
   "category_id": 5,
   "name_uz": "Katakli keng ko‘ylak",
   "name_ru": "Свободная рубашка в клетку",
   "desc_uz": "Keng bichim.",
   "desc_ru": "Свободный крой.",
   "price": 380000,
   "old_price": null,
   "sale_until": null,
   "sizes": [
    "S",
    "M",
    "L",
    "XL"
   ],
   "colors": [
    {
     "hex": "#823947",
     "name_uz": "Bordo",
     "name_ru": "Бордовый",
     "photos": [
      "%BASE%photos/17703_0.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/17703_0.jpg"
   ],
   "model_photos": [
    "%BASE%photos/17703_0.jpg"
   ],
   "is_new": false,
   "fit": "large",
   "track_stock": true,
   "stock": {
    "#823947|S": 2,
    "#823947|M": 5,
    "#823947|L": 1,
    "#823947|XL": 7
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 20,
   "category_id": 5,
   "name_uz": "Jinsi ko‘ylak",
   "name_ru": "Джинсовая рубашка",
   "desc_uz": "Ko‘krak cho‘ntaklari bor.",
   "desc_ru": "С нагрудными карманами.",
   "price": 770000,
   "old_price": null,
   "sale_until": null,
   "sizes": [
    "S",
    "M"
   ],
   "colors": [
    {
     "hex": "#304870",
     "name_uz": "Ko‘k",
     "name_ru": "Синий",
     "photos": [
      "%BASE%photos/denim_top.jpg",
      "%BASE%photos/17753_0.jpg",
      "%BASE%photos/17647_3.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/denim_top.jpg",
    "%BASE%photos/17753_0.jpg",
    "%BASE%photos/17647_3.jpg"
   ],
   "model_photos": [
    "%BASE%photos/denim_top.jpg",
    "%BASE%photos/17753_0.jpg",
    "%BASE%photos/17647_3.jpg"
   ],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#304870|S": 3,
    "#304870|M": 4
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 19,
   "category_id": 5,
   "name_uz": "Oq keng bluzka",
   "name_ru": "Белая свободная блузка",
   "desc_uz": "XXL gacha.",
   "desc_ru": "До XXL.",
   "price": 400000,
   "old_price": null,
   "sale_until": null,
   "sizes": [
    "S",
    "M",
    "L",
    "XL",
    "XXL"
   ],
   "colors": [
    {
     "hex": "#f6f5ed",
     "name_uz": "Oq",
     "name_ru": "Белый",
     "photos": [
      "%BASE%photos/blouse_w.jpg",
      "%BASE%photos/17706_0.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/blouse_w.jpg",
    "%BASE%photos/17706_0.jpg"
   ],
   "model_photos": [
    "%BASE%photos/blouse_w.jpg",
    "%BASE%photos/17706_0.jpg"
   ],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#f6f5ed|S": 0,
    "#f6f5ed|M": 8,
    "#f6f5ed|L": 2,
    "#f6f5ed|XL": 5,
    "#f6f5ed|XXL": 1
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 18,
   "category_id": 5,
   "name_uz": "Tik yoqali bluzka",
   "name_ru": "Блузка с воротником-стойкой",
   "desc_uz": "Tugmali, yengi hajmli.",
   "desc_ru": "На пуговицах, объёмный рукав.",
   "price": 570000,
   "old_price": null,
   "sale_until": null,
   "sizes": [
    "M",
    "L"
   ],
   "colors": [
    {
     "hex": "#efe6d8",
     "name_uz": "Sutrang",
     "name_ru": "Молочный",
     "photos": [
      "%BASE%photos/17567_0.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/17567_0.jpg"
   ],
   "model_photos": [
    "%BASE%photos/17567_0.jpg"
   ],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#efe6d8|M": 7,
    "#efe6d8|L": 0
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 17,
   "category_id": 5,
   "name_uz": "Zig‘ir matoli bluzka",
   "name_ru": "Льняная блузка",
   "desc_uz": "100% zig‘ir.",
   "desc_ru": "100% лён.",
   "price": 450000,
   "old_price": null,
   "sale_until": null,
   "sizes": [
    "S",
    "M",
    "L",
    "XL"
   ],
   "colors": [
    {
     "hex": "#f6f5ed",
     "name_uz": "Oq",
     "name_ru": "Белый",
     "photos": [
      "%BASE%photos/17477_0.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/17477_0.jpg"
   ],
   "model_photos": [
    "%BASE%photos/17477_0.jpg"
   ],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#f6f5ed|S": 6,
    "#f6f5ed|M": 2,
    "#f6f5ed|L": 0,
    "#f6f5ed|XL": 8
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 16,
   "category_id": 5,
   "name_uz": "Gulli baskali bluzka",
   "name_ru": "Блузка с баской и вышивкой",
   "desc_uz": "V shaklidagi yoqa, hajmli yeng.",
   "desc_ru": "V-образный вырез, объёмный рукав.",
   "price": 350000,
   "old_price": null,
   "sale_until": null,
   "sizes": [
    "S",
    "M",
    "L"
   ],
   "colors": [
    {
     "hex": "#efe6d8",
     "name_uz": "Sutrang",
     "name_ru": "Молочный",
     "photos": [
      "%BASE%photos/17483_0.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/17483_0.jpg"
   ],
   "model_photos": [
    "%BASE%photos/17483_0.jpg"
   ],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#efe6d8|S": 5,
    "#efe6d8|M": 1,
    "#efe6d8|L": 7
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 15,
   "category_id": 5,
   "name_uz": "Ikat naqshli korset",
   "name_ru": "Корсет с узором икат",
   "desc_uz": "Yelkasi ochiq, oq-qora naqsh.",
   "desc_ru": "Открытые плечи, чёрно-белый узор.",
   "price": 300000,
   "old_price": null,
   "sale_until": null,
   "sizes": [
    "S",
    "M",
    "L",
    "XL",
    "XXL"
   ],
   "colors": [
    {
     "hex": "#19191c",
     "name_uz": "Qora",
     "name_ru": "Чёрный",
     "photos": [
      "%BASE%photos/17822_1.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/17822_1.jpg"
   ],
   "model_photos": [
    "%BASE%photos/17822_1.jpg"
   ],
   "is_new": false,
   "fit": "small",
   "track_stock": true,
   "stock": {
    "#19191c|S": 4,
    "#19191c|M": 1,
    "#19191c|L": 6,
    "#19191c|XL": 2,
    "#19191c|XXL": 0
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 14,
   "category_id": 6,
   "name_uz": "To‘g‘ri jinsi",
   "name_ru": "Прямые джинсы",
   "desc_uz": "To‘g‘ri bichim.",
   "desc_ru": "Прямой крой.",
   "price": 550000,
   "old_price": null,
   "sale_until": null,
   "sizes": [
    "S",
    "M",
    "L",
    "XL"
   ],
   "colors": [
    {
     "hex": "#304870",
     "name_uz": "Ko‘k",
     "name_ru": "Синий",
     "photos": [
      "%BASE%photos/denim_jeans.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/denim_jeans.jpg"
   ],
   "model_photos": [
    "%BASE%photos/denim_jeans.jpg"
   ],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#304870|S": 8,
    "#304870|M": 2,
    "#304870|L": 5,
    "#304870|XL": 1
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 13,
   "category_id": 6,
   "name_uz": "Kamarli jigarrang jinsi",
   "name_ru": "Коричневые джинсы с ремнём",
   "desc_uz": "Kamar to‘plamda.",
   "desc_ru": "Ремень в комплекте.",
   "price": 550000,
   "old_price": null,
   "sale_until": null,
   "sizes": [
    "S",
    "M",
    "L",
    "XL"
   ],
   "colors": [
    {
     "hex": "#432a22",
     "name_uz": "Shokoladrang",
     "name_ru": "Шоколадный",
     "photos": [
      "%BASE%photos/jeans_brown.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/jeans_brown.jpg"
   ],
   "model_photos": [
    "%BASE%photos/jeans_brown.jpg"
   ],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#432a22|S": 0,
    "#432a22|M": 3,
    "#432a22|L": 4,
    "#432a22|XL": 1
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 12,
   "category_id": 6,
   "name_uz": "Uzun jigarrang yubka",
   "name_ru": "Длинная коричневая юбка",
   "desc_uz": "To‘g‘ri bichim, beli past.",
   "desc_ru": "Прямая, с низкой посадкой.",
   "price": 400000,
   "old_price": null,
   "sale_until": null,
   "sizes": [
    "S",
    "M",
    "L",
    "XL"
   ],
   "colors": [
    {
     "hex": "#624032",
     "name_uz": "Jigarrang",
     "name_ru": "Коричневый",
     "photos": [
      "%BASE%photos/skirt_brown.jpg",
      "%BASE%photos/17773_0.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/skirt_brown.jpg",
    "%BASE%photos/17773_0.jpg"
   ],
   "model_photos": [
    "%BASE%photos/skirt_brown.jpg",
    "%BASE%photos/17773_0.jpg"
   ],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#624032|S": 2,
    "#624032|M": 0,
    "#624032|L": 8,
    "#624032|XL": 2
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 11,
   "category_id": 6,
   "name_uz": "Uzun qora yubka",
   "name_ru": "Длинная чёрная юбка",
   "desc_uz": "XXXL gacha.",
   "desc_ru": "До XXXL.",
   "price": 350000,
   "old_price": null,
   "sale_until": null,
   "sizes": [
    "S-M",
    "L-XL",
    "XXL-XXXL"
   ],
   "colors": [
    {
     "hex": "#19191c",
     "name_uz": "Qora",
     "name_ru": "Чёрный",
     "photos": [
      "%BASE%photos/skirt_long.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/skirt_long.jpg"
   ],
   "model_photos": [
    "%BASE%photos/skirt_long.jpg"
   ],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#19191c|S-M": 1,
    "#19191c|L-XL": 7,
    "#19191c|XXL-XXXL": 0
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 10,
   "category_id": 6,
   "name_uz": "Yubka-shorti",
   "name_ru": "Юбка-шорты",
   "desc_uz": "Yo‘l-yo‘l jaket bilan birga kiyiladi.",
   "desc_ru": "В пару к жакету в полоску.",
   "price": 250000,
   "old_price": null,
   "sale_until": null,
   "sizes": [
    "S",
    "M"
   ],
   "colors": [
    {
     "hex": "#a08274",
     "name_uz": "Kulrang-jigarrang",
     "name_ru": "Тауп",
     "photos": [
      "%BASE%photos/skort.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/skort.jpg"
   ],
   "model_photos": [
    "%BASE%photos/skort.jpg"
   ],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#a08274|S": 1,
    "#a08274|M": 6
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 9,
   "category_id": 7,
   "name_uz": "Panama shlyapa",
   "name_ru": "Шляпа-панама",
   "desc_uz": "Yumshoq, qo‘ng‘iroqsimon.",
   "desc_ru": "Мягкая, в форме колокола.",
   "price": 240000,
   "old_price": null,
   "sale_until": null,
   "sizes": [],
   "colors": [
    {
     "hex": "#19191c",
     "name_uz": "Qora",
     "name_ru": "Чёрный",
     "photos": [
      "%BASE%photos/hat_black.jpg"
     ]
    },
    {
     "hex": "#d3b699",
     "name_uz": "Bej",
     "name_ru": "Бежевый",
     "photos": [
      "%BASE%photos/hat_beige.jpg"
     ]
    },
    {
     "hex": "#83838a",
     "name_uz": "Kulrang",
     "name_ru": "Серый",
     "photos": [
      "%BASE%photos/hat_gray.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/hat_black.jpg",
    "%BASE%photos/hat_beige.jpg",
    "%BASE%photos/hat_gray.jpg"
   ],
   "model_photos": [
    "%BASE%photos/hat_black.jpg",
    "%BASE%photos/hat_beige.jpg",
    "%BASE%photos/hat_gray.jpg"
   ],
   "is_new": true,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#19191c|": 6,
    "#d3b699|": 2,
    "#83838a|": 9
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 8,
   "category_id": 7,
   "name_uz": "Yirik toshli marjon",
   "name_ru": "Ожерелье из крупных бусин",
   "desc_uz": "Bo‘yinga yaqin taqiladi.",
   "desc_ru": "Носится близко к шее.",
   "price": 180000,
   "old_price": null,
   "sale_until": null,
   "sizes": [],
   "colors": [
    {
     "hex": "#267450",
     "name_uz": "Yashil",
     "name_ru": "Зелёный",
     "photos": [
      "%BASE%photos/neck_green.jpg"
     ]
    },
    {
     "hex": "#624032",
     "name_uz": "Jigarrang",
     "name_ru": "Коричневый",
     "photos": [
      "%BASE%photos/neck_brown.jpg"
     ]
    },
    {
     "hex": "#b9bcc2",
     "name_uz": "Kumushrang",
     "name_ru": "Серебряный",
     "photos": [
      "%BASE%photos/neck_silver.jpg"
     ]
    },
    {
     "hex": "#c9774f",
     "name_uz": "Rang-barang",
     "name_ru": "Разноцветный",
     "photos": [
      "%BASE%photos/neck_mix.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/neck_green.jpg",
    "%BASE%photos/neck_brown.jpg",
    "%BASE%photos/neck_silver.jpg",
    "%BASE%photos/neck_mix.jpg"
   ],
   "model_photos": [
    "%BASE%photos/neck_green.jpg",
    "%BASE%photos/neck_brown.jpg",
    "%BASE%photos/neck_silver.jpg",
    "%BASE%photos/neck_mix.jpg"
   ],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#267450|": 2,
    "#624032|": 9,
    "#b9bcc2|": 1,
    "#c9774f|": 6
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 7,
   "category_id": 7,
   "name_uz": "To‘plam: marjon va sirg‘a",
   "name_ru": "Комплект: ожерелье и серьги",
   "desc_uz": "Marjon va sirg‘a birga.",
   "desc_ru": "Ожерелье и серьги вместе.",
   "price": 270000,
   "old_price": null,
   "sale_until": null,
   "sizes": [],
   "colors": [
    {
     "hex": "#c9774f",
     "name_uz": "Rang-barang",
     "name_ru": "Разноцветный",
     "photos": [
      "%BASE%photos/set_multi.jpg"
     ]
    },
    {
     "hex": "#e8dcdc",
     "name_uz": "Shaffof",
     "name_ru": "Прозрачный",
     "photos": [
      "%BASE%photos/set_clear.jpg"
     ]
    },
    {
     "hex": "#c9a45c",
     "name_uz": "Oltinrang",
     "name_ru": "Золотой",
     "photos": [
      "%BASE%photos/set_gold.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/set_multi.jpg",
    "%BASE%photos/set_clear.jpg",
    "%BASE%photos/set_gold.jpg"
   ],
   "model_photos": [
    "%BASE%photos/set_multi.jpg",
    "%BASE%photos/set_clear.jpg",
    "%BASE%photos/set_gold.jpg"
   ],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#c9774f|": 9,
    "#e8dcdc|": 1,
    "#c9a45c|": 6
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 6,
   "category_id": 7,
   "name_uz": "Gul shaklidagi sirg‘a",
   "name_ru": "Серьги-цветы",
   "desc_uz": "Yirik, oltinrang.",
   "desc_ru": "Крупные, золотистые.",
   "price": 120000,
   "old_price": null,
   "sale_until": null,
   "sizes": [],
   "colors": [
    {
     "hex": "#c9a45c",
     "name_uz": "Oltinrang",
     "name_ru": "Золотой",
     "photos": [
      "%BASE%photos/earring.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/earring.jpg"
   ],
   "model_photos": [
    "%BASE%photos/earring.jpg"
   ],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#c9a45c|": 1
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 5,
   "category_id": 7,
   "name_uz": "Marvarid ko‘rinishli bilaguzuk",
   "name_ru": "Браслет с крупной бусиной",
   "desc_uz": "Bir necha qatorli.",
   "desc_ru": "В несколько рядов.",
   "price": 180000,
   "old_price": null,
   "sale_until": null,
   "sizes": [],
   "colors": [
    {
     "hex": "#efe6d8",
     "name_uz": "Sutrang",
     "name_ru": "Молочный",
     "photos": [
      "%BASE%photos/17853_0.jpg"
     ]
    },
    {
     "hex": "#19191c",
     "name_uz": "Qora",
     "name_ru": "Чёрный",
     "photos": [
      "%BASE%photos/17853_1.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/17853_0.jpg",
    "%BASE%photos/17853_1.jpg"
   ],
   "model_photos": [
    "%BASE%photos/17853_0.jpg",
    "%BASE%photos/17853_1.jpg"
   ],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#efe6d8|": 6,
    "#19191c|": 2
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 4,
   "category_id": 7,
   "name_uz": "Katta qora sumka",
   "name_ru": "Большая чёрная сумка",
   "desc_uz": "Yelkaga osiladi.",
   "desc_ru": "Носится на плече.",
   "price": 820000,
   "old_price": null,
   "sale_until": null,
   "sizes": [],
   "colors": [
    {
     "hex": "#19191c",
     "name_uz": "Qora",
     "name_ru": "Чёрный",
     "photos": [
      "%BASE%photos/bag_black.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/bag_black.jpg"
   ],
   "model_photos": [
    "%BASE%photos/bag_black.jpg"
   ],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#19191c|": 2
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 3,
   "category_id": 7,
   "name_uz": "Munchoqli kichik sumka",
   "name_ru": "Маленькая сумка из бусин",
   "desc_uz": "Oqshom uchun.",
   "desc_ru": "Для вечернего выхода.",
   "price": 450000,
   "old_price": null,
   "sale_until": null,
   "sizes": [],
   "colors": [
    {
     "hex": "#efe6d8",
     "name_uz": "Sutrang",
     "name_ru": "Молочный",
     "photos": [
      "%BASE%photos/bag_pearl.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/bag_pearl.jpg"
   ],
   "model_photos": [
    "%BASE%photos/bag_pearl.jpg"
   ],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#efe6d8|": 9
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 2,
   "category_id": 7,
   "name_uz": "Paypoq",
   "name_ru": "Носки",
   "desc_uz": "Bordo va qizil rangda.",
   "desc_ru": "В бордовом и красном цвете.",
   "price": 70000,
   "old_price": null,
   "sale_until": null,
   "sizes": [],
   "colors": [
    {
     "hex": "#823947",
     "name_uz": "Bordo",
     "name_ru": "Бордовый",
     "photos": [
      "%BASE%photos/socks_wine.jpg"
     ]
    },
    {
     "hex": "#c43833",
     "name_uz": "Qizil",
     "name_ru": "Красный",
     "photos": [
      "%BASE%photos/socks_red.jpg"
     ]
    }
   ],
   "photos": [
    "%BASE%photos/socks_wine.jpg",
    "%BASE%photos/socks_red.jpg"
   ],
   "model_photos": [
    "%BASE%photos/socks_wine.jpg",
    "%BASE%photos/socks_red.jpg"
   ],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "#823947|": 14,
    "#c43833|": 2
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  },
  {
   "id": 1,
   "category_id": 7,
   "name_uz": "Sovg‘a sertifikati, 500 000 so‘m",
   "name_ru": "Подарочный сертификат, 500 000 сум",
   "desc_uz": "",
   "desc_ru": "",
   "price": 400000,
   "old_price": 500000,
   "sale_until": null,
   "sizes": [],
   "colors": [],
   "photos": [
    "%BASE%photos/cert.jpg"
   ],
   "model_photos": [],
   "is_new": false,
   "fit": "",
   "track_stock": true,
   "stock": {
    "|": 6
   },
   "in_stock": true,
   "visible": true,
   "sort": 0,
   "version": 1
  }
 ],
 "settings": {
  "shop_name": "CHIROYLI",
  "tagline_uz": "Ayollar kiyimi",
  "tagline_ru": "Женская одежда",
  "channel": "@chiroyli_store",
  "contact": "@Chiroyli_operator",
  "pickup_address": "Toshkent, Afrosiyob / Афросиаб 39, metro Oybek",
  "delivery_price": 30000,
  "free_from": 1000000,
  "card_number": "",
  "card_owner": "",
  "orders_chat": "",
  "post_lang": "uz",
  "admin_lang": "uz",
  "pay_click": true,
  "pay_payme": true,
  "seller_info": "",
  "remind_hours": 3,
  "digest_hour": 9,
  "low_stock": 2,
  "pay_hours": 24,
  "zones": [
   {
    "id": "z1",
    "name_uz": "Toshkent shahri",
    "name_ru": "Ташкент",
    "price": 30000,
    "free_from": 1000000,
    "slots": true,
    "days_min": 0,
    "days_max": 0
   },
   {
    "id": "z2",
    "name_uz": "Boshqa viloyatlar",
    "name_ru": "Другие регионы",
    "price": 50000,
    "free_from": 0,
    "slots": false,
    "days_min": 2,
    "days_max": 5
   }
  ],
  "gifts": [
   {
    "id": "g1",
    "from": 1500000,
    "product_id": 2,
    "name_uz": "",
    "name_ru": ""
   }
  ],
  "looks": [
   {
    "id": "l1",
    "name_uz": "Yo‘l-yo‘l to‘plam",
    "name_ru": "Костюм в полоску",
    "photo": "%BASE%photos/17822_0.jpg",
    "pct": 5,
    "visible": true,
    "items": [
     {
      "id": 42,
      "color": "#a08274"
     },
     {
      "id": 10,
      "color": "#a08274"
     }
    ]
   },
   {
    "id": "l2",
    "name_uz": "Jinsi uslubi",
    "name_ru": "Образ в дениме",
    "photo": "%BASE%photos/17753_0.jpg",
    "pct": 5,
    "visible": true,
    "items": [
     {
      "id": 20,
      "color": "#304870"
     },
     {
      "id": 14,
      "color": "#304870"
     }
    ]
   },
   {
    "id": "l3",
    "name_uz": "Oq va qora",
    "name_ru": "Белое с чёрным",
    "photo": "%BASE%photos/17706_0.jpg",
    "pct": 5,
    "visible": true,
    "items": [
     {
      "id": 19,
      "color": "#f6f5ed"
     },
     {
      "id": 11,
      "color": "#19191c"
     }
    ]
   },
   {
    "id": "l4",
    "name_uz": "Oqshom uchun",
    "name_ru": "На вечер",
    "photo": "",
    "pct": 5,
    "visible": true,
    "items": [
     {
      "id": 56,
      "color": "#19191c"
     },
     {
      "id": 5,
      "color": "#efe6d8"
     },
     {
      "id": 6,
      "color": "#c9a45c"
     }
    ]
   }
  ],
  "showroom": {
   "on": true,
   "addr_uz": "Toshkent, Afrosiyob ko‘chasi 39, Oybek metrosi",
   "addr_ru": "Ташкент, ул. Афросиаб, 39, метро Ойбек",
   "hours": "",
   "text_uz": "Kiyib ko‘rish mumkin. Boshqa filiallar: Maksim Gorkiy, S-1, S-5, Compass, Parus.",
   "text_ru": "Можно примерить. Другие филиалы: Максим Горький, Ц-1, Ц-5, ТЦ Compass, ТЦ Parus.",
   "map": "https://yandex.uz/maps/?text=%D0%A2%D0%B0%D1%88%D0%BA%D0%B5%D0%BD%D1%82%2C%20%D1%83%D0%BB%D0%B8%D1%86%D0%B0%20%D0%90%D1%84%D1%80%D0%BE%D1%81%D0%B8%D0%B0%D0%B1%2C%2039",
   "photos": [
    "%BASE%photos/17710_0.jpg",
    "%BASE%photos/17687_0.jpg",
    "%BASE%photos/18106_3.jpg",
    "%BASE%photos/17946_0.jpg"
   ]
  }
 },
 "promos": [
  {
   "code": "START10",
   "kind": "percent",
   "value": 10,
   "min_total": 500000,
   "max_uses": 100,
   "used": 0,
   "once_per_user": true,
   "until": "2027-01-31",
   "active": true
  }
 ]
};
export const GOODS = (base) => JSON.parse(JSON.stringify(D).replaceAll('%BASE%', base));
