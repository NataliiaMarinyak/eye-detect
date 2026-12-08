// Коди країн для поля телефону в заявках.
// Навіщо: раніше людина могла написати «5759154749» без коду країни, і в Telegram
// приходив номер, за яким незрозуміло, куди дзвонити чи писати.
// Список покриває країни, з яких реально приходять заявки. Якщо потрібної немає —
// людина вводить номер повністю, починаючи з «+», і ми беремо його як є.

export const COUNTRIES = [
  { iso: "UA", dial: "+380", flag: "🇺🇦", uk: "Україна", ru: "Украина", en: "Ukraine" },
  { iso: "PL", dial: "+48", flag: "🇵🇱", uk: "Польща", ru: "Польша", en: "Poland" },
  { iso: "DE", dial: "+49", flag: "🇩🇪", uk: "Німеччина", ru: "Германия", en: "Germany" },
  { iso: "CZ", dial: "+420", flag: "🇨🇿", uk: "Чехія", ru: "Чехия", en: "Czechia" },
  { iso: "SK", dial: "+421", flag: "🇸🇰", uk: "Словаччина", ru: "Словакия", en: "Slovakia" },
  { iso: "HU", dial: "+36", flag: "🇭🇺", uk: "Угорщина", ru: "Венгрия", en: "Hungary" },
  { iso: "RO", dial: "+40", flag: "🇷🇴", uk: "Румунія", ru: "Румыния", en: "Romania" },
  { iso: "MD", dial: "+373", flag: "🇲🇩", uk: "Молдова", ru: "Молдова", en: "Moldova" },
  { iso: "BG", dial: "+359", flag: "🇧🇬", uk: "Болгарія", ru: "Болгария", en: "Bulgaria" },
  { iso: "GB", dial: "+44", flag: "🇬🇧", uk: "Велика Британія", ru: "Великобритания", en: "United Kingdom" },
  { iso: "IE", dial: "+353", flag: "🇮🇪", uk: "Ірландія", ru: "Ирландия", en: "Ireland" },
  { iso: "US", dial: "+1", flag: "🇺🇸", uk: "США / Канада", ru: "США / Канада", en: "USA / Canada" },
  { iso: "IT", dial: "+39", flag: "🇮🇹", uk: "Італія", ru: "Италия", en: "Italy" },
  { iso: "ES", dial: "+34", flag: "🇪🇸", uk: "Іспанія", ru: "Испания", en: "Spain" },
  { iso: "PT", dial: "+351", flag: "🇵🇹", uk: "Португалія", ru: "Португалия", en: "Portugal" },
  { iso: "FR", dial: "+33", flag: "🇫🇷", uk: "Франція", ru: "Франция", en: "France" },
  { iso: "NL", dial: "+31", flag: "🇳🇱", uk: "Нідерланди", ru: "Нидерланды", en: "Netherlands" },
  { iso: "BE", dial: "+32", flag: "🇧🇪", uk: "Бельгія", ru: "Бельгия", en: "Belgium" },
  { iso: "LU", dial: "+352", flag: "🇱🇺", uk: "Люксембург", ru: "Люксембург", en: "Luxembourg" },
  { iso: "AT", dial: "+43", flag: "🇦🇹", uk: "Австрія", ru: "Австрия", en: "Austria" },
  { iso: "CH", dial: "+41", flag: "🇨🇭", uk: "Швейцарія", ru: "Швейцария", en: "Switzerland" },
  { iso: "LT", dial: "+370", flag: "🇱🇹", uk: "Литва", ru: "Литва", en: "Lithuania" },
  { iso: "LV", dial: "+371", flag: "🇱🇻", uk: "Латвія", ru: "Латвия", en: "Latvia" },
  { iso: "EE", dial: "+372", flag: "🇪🇪", uk: "Естонія", ru: "Эстония", en: "Estonia" },
  { iso: "FI", dial: "+358", flag: "🇫🇮", uk: "Фінляндія", ru: "Финляндия", en: "Finland" },
  { iso: "SE", dial: "+46", flag: "🇸🇪", uk: "Швеція", ru: "Швеция", en: "Sweden" },
  { iso: "NO", dial: "+47", flag: "🇳🇴", uk: "Норвегія", ru: "Норвегия", en: "Norway" },
  { iso: "DK", dial: "+45", flag: "🇩🇰", uk: "Данія", ru: "Дания", en: "Denmark" },
  { iso: "IS", dial: "+354", flag: "🇮🇸", uk: "Ісландія", ru: "Исландия", en: "Iceland" },
  { iso: "GR", dial: "+30", flag: "🇬🇷", uk: "Греція", ru: "Греция", en: "Greece" },
  { iso: "CY", dial: "+357", flag: "🇨🇾", uk: "Кіпр", ru: "Кипр", en: "Cyprus" },
  { iso: "MT", dial: "+356", flag: "🇲🇹", uk: "Мальта", ru: "Мальта", en: "Malta" },
  { iso: "SI", dial: "+386", flag: "🇸🇮", uk: "Словенія", ru: "Словения", en: "Slovenia" },
  { iso: "HR", dial: "+385", flag: "🇭🇷", uk: "Хорватія", ru: "Хорватия", en: "Croatia" },
  { iso: "RS", dial: "+381", flag: "🇷🇸", uk: "Сербія", ru: "Сербия", en: "Serbia" },
  { iso: "BA", dial: "+387", flag: "🇧🇦", uk: "Боснія і Герцеговина", ru: "Босния и Герцеговина", en: "Bosnia and Herzegovina" },
  { iso: "ME", dial: "+382", flag: "🇲🇪", uk: "Чорногорія", ru: "Черногория", en: "Montenegro" },
  { iso: "MK", dial: "+389", flag: "🇲🇰", uk: "Північна Македонія", ru: "Северная Македония", en: "North Macedonia" },
  { iso: "AL", dial: "+355", flag: "🇦🇱", uk: "Албанія", ru: "Албания", en: "Albania" },
  { iso: "TR", dial: "+90", flag: "🇹🇷", uk: "Туреччина", ru: "Турция", en: "Türkiye" },
  { iso: "GE", dial: "+995", flag: "🇬🇪", uk: "Грузія", ru: "Грузия", en: "Georgia" },
  { iso: "AM", dial: "+374", flag: "🇦🇲", uk: "Вірменія", ru: "Армения", en: "Armenia" },
  { iso: "AZ", dial: "+994", flag: "🇦🇿", uk: "Азербайджан", ru: "Азербайджан", en: "Azerbaijan" },
  { iso: "KZ", dial: "+7", flag: "🇰🇿", uk: "Казахстан", ru: "Казахстан", en: "Kazakhstan" },
  { iso: "IL", dial: "+972", flag: "🇮🇱", uk: "Ізраїль", ru: "Израиль", en: "Israel" },
  { iso: "AE", dial: "+971", flag: "🇦🇪", uk: "ОАЕ", ru: "ОАЭ", en: "UAE" },
  { iso: "SA", dial: "+966", flag: "🇸🇦", uk: "Саудівська Аравія", ru: "Саудовская Аравия", en: "Saudi Arabia" },
  { iso: "QA", dial: "+974", flag: "🇶🇦", uk: "Катар", ru: "Катар", en: "Qatar" },
  { iso: "EG", dial: "+20", flag: "🇪🇬", uk: "Єгипет", ru: "Египет", en: "Egypt" },
  { iso: "IN", dial: "+91", flag: "🇮🇳", uk: "Індія", ru: "Индия", en: "India" },
  { iso: "CN", dial: "+86", flag: "🇨🇳", uk: "Китай", ru: "Китай", en: "China" },
  { iso: "JP", dial: "+81", flag: "🇯🇵", uk: "Японія", ru: "Япония", en: "Japan" },
  { iso: "KR", dial: "+82", flag: "🇰🇷", uk: "Південна Корея", ru: "Южная Корея", en: "South Korea" },
  { iso: "AU", dial: "+61", flag: "🇦🇺", uk: "Австралія", ru: "Австралия", en: "Australia" },
  { iso: "NZ", dial: "+64", flag: "🇳🇿", uk: "Нова Зеландія", ru: "Новая Зеландия", en: "New Zealand" },
  { iso: "ZA", dial: "+27", flag: "🇿🇦", uk: "ПАР", ru: "ЮАР", en: "South Africa" },
  { iso: "BR", dial: "+55", flag: "🇧🇷", uk: "Бразилія", ru: "Бразилия", en: "Brazil" },
  { iso: "AR", dial: "+54", flag: "🇦🇷", uk: "Аргентина", ru: "Аргентина", en: "Argentina" },
  { iso: "MX", dial: "+52", flag: "🇲🇽", uk: "Мексика", ru: "Мексика", en: "Mexico" },
  { iso: "TH", dial: "+66", flag: "🇹🇭", uk: "Таїланд", ru: "Таиланд", en: "Thailand" },
];

// Назва країни мовою сторінки.
export const countryName = (c, lang) => (c ? c[lang] || c.en : "");

// Країна за ISO-кодом (UA, PL…).
export const byIso = (iso) => COUNTRIES.find((c) => c.iso === String(iso || "").toUpperCase());

// Часовий пояс пристрою → країна. Це надійніша підказка, ніж мова браузера:
// у половини світу Chrome стоїть як en-US, а годинник телефона показує, де людина насправді.
// VPN на часовий пояс не впливає.
const TZ = {
  UA: ["Europe/Kyiv", "Europe/Kiev", "Europe/Uzhgorod", "Europe/Zaporozhye"],
  PL: ["Europe/Warsaw"], DE: ["Europe/Berlin", "Europe/Busingen"], CZ: ["Europe/Prague"],
  SK: ["Europe/Bratislava"], HU: ["Europe/Budapest"], RO: ["Europe/Bucharest"], MD: ["Europe/Chisinau"],
  BG: ["Europe/Sofia"], GB: ["Europe/London"], IE: ["Europe/Dublin"],
  US: [
    "America/New_York", "America/Chicago", "America/Denver", "America/Los_Angeles", "America/Phoenix",
    "America/Anchorage", "America/Detroit", "America/Boise", "Pacific/Honolulu",
    "America/Toronto", "America/Vancouver", "America/Edmonton", "America/Winnipeg", "America/Halifax",
    "America/Montreal", "America/Regina", "America/St_Johns",
  ],
  IT: ["Europe/Rome"], ES: ["Europe/Madrid", "Atlantic/Canary", "Africa/Ceuta"],
  PT: ["Europe/Lisbon", "Atlantic/Madeira", "Atlantic/Azores"], FR: ["Europe/Paris"],
  NL: ["Europe/Amsterdam"], BE: ["Europe/Brussels"], LU: ["Europe/Luxembourg"], AT: ["Europe/Vienna"],
  CH: ["Europe/Zurich"], LT: ["Europe/Vilnius"], LV: ["Europe/Riga"], EE: ["Europe/Tallinn"],
  FI: ["Europe/Helsinki"], SE: ["Europe/Stockholm"], NO: ["Europe/Oslo"], DK: ["Europe/Copenhagen"],
  IS: ["Atlantic/Reykjavik"], GR: ["Europe/Athens"], CY: ["Asia/Nicosia", "Europe/Nicosia"],
  MT: ["Europe/Malta"], SI: ["Europe/Ljubljana"], HR: ["Europe/Zagreb"], RS: ["Europe/Belgrade"],
  BA: ["Europe/Sarajevo"], ME: ["Europe/Podgorica"], MK: ["Europe/Skopje"], AL: ["Europe/Tirane"],
  TR: ["Europe/Istanbul", "Asia/Istanbul"], GE: ["Asia/Tbilisi"], AM: ["Asia/Yerevan"], AZ: ["Asia/Baku"],
  KZ: ["Asia/Almaty", "Asia/Qyzylorda", "Asia/Aqtobe", "Asia/Aqtau", "Asia/Atyrau", "Asia/Oral", "Asia/Qostanay"],
  IL: ["Asia/Jerusalem", "Asia/Tel_Aviv"], AE: ["Asia/Dubai"], SA: ["Asia/Riyadh"], QA: ["Asia/Qatar"],
  EG: ["Africa/Cairo"], IN: ["Asia/Kolkata", "Asia/Calcutta"], CN: ["Asia/Shanghai"], JP: ["Asia/Tokyo"],
  KR: ["Asia/Seoul"],
  AU: ["Australia/Sydney", "Australia/Melbourne", "Australia/Brisbane", "Australia/Perth", "Australia/Adelaide", "Australia/Hobart", "Australia/Darwin"],
  NZ: ["Pacific/Auckland"], ZA: ["Africa/Johannesburg"], BR: ["America/Sao_Paulo"],
  AR: ["America/Argentina/Buenos_Aires", "America/Buenos_Aires"], MX: ["America/Mexico_City"], TH: ["Asia/Bangkok"],
};

const isoByTimeZone = (tz) => {
  if (!tz) return "";
  for (const iso of Object.keys(TZ)) if (TZ[iso].includes(tz)) return iso;
  return "";
};

// Країна, з якої, найімовірніше, пише людина. Порядок підказок:
// 1) часовий пояс пристрою; 2) регіон з мови браузера, крім «US» (en-US — типова мова Chrome
// у всьому світі, їй вірити не можна); 3) для української і російської версій — Україна;
// на англійській, якщо нічого не вгадали, поле лишається порожнім і людина обирає сама.
export const guessIso = (lang = "uk") => {
  const fallback = lang === "en" ? "" : "UA";
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const byTz = isoByTimeZone(tz);
    if (byTz) return byTz;
    // Пояс відомий, але країни немає в нашому списку — мові браузера тут не віримо.
    if (tz) return fallback;
  } catch {
    // старий браузер без Intl — ідемо далі
  }
  if (typeof navigator === "undefined") return fallback;
  const tags = [navigator.language, ...(navigator.languages || [])].filter(Boolean);
  for (const tag of tags) {
    const region = String(tag).split("-")[1];
    if (region && region.toUpperCase() !== "US" && byIso(region)) return region.toUpperCase();
  }
  return fallback;
};

// Збирає повний номер з коду країни і того, що ввела людина.
// Правила: «@username» лишаємо як є (Telegram); номер, що вже починається з «+»,
// беремо як введено; місцевий номер («067…») отримує код країни замість нуля.
export const composePhone = (dialCode, value) => {
  const raw = String(value || "").trim();
  if (!raw) return "";
  if (raw.startsWith("@")) return raw;

  const digits = raw.replace(/\D/g, "");
  if (!digits) return raw;
  if (raw.startsWith("+")) return `+${digits}`;

  const dial = String(dialCode || "").replace(/\D/g, "");
  // Країну не обрано — нічого не вигадуємо, лишаємо як ввели (сервер позначить це в заявці).
  if (!dial) return raw;
  if (digits.startsWith(`00${dial}`)) return `+${digits.slice(2)}`;
  // Код уже всередині номера — тільки якщо після нього лишається повноцінний номер.
  if (digits.startsWith(dial) && digits.length >= dial.length + 7) return `+${digits}`;
  return `+${dial}${digits.replace(/^0+/, "")}`;
};

// Зворотний пошук для заявки: за номером «+48512345678» повертає Польщу.
// Спершу довші коди, щоб «+380» не сплутати з «+38».
const BY_LENGTH = [...COUNTRIES].sort((a, b) => b.dial.length - a.dial.length);

export const countryOfPhone = (phone) => {
  const value = String(phone || "").trim();
  if (!value.startsWith("+")) return null;
  const digits = value.replace(/\D/g, "");
  return BY_LENGTH.find((c) => digits.startsWith(c.dial.replace("+", ""))) || null;
};
