"use client";
import { useEffect, useState } from "react";
import { COUNTRIES, countryName, byIso, guessIso } from "@/data/countryCodes";
import styles from "./PhoneField.module.scss";

// Поле телефону з кодом країни.
// Ліворуч — вибір країни (прапорець і код), праворуч — сам номер.
// Країну підставляємо за часовим поясом пристрою; людина може змінити.
// Номер, введений повністю з «+», лишається як є — код країни з нього і беремо.
//
// Компонент не збирає номер сам: і OrderForm, і квіз складають його перед відправкою
// через composePhone(dial, tel). Так в обох формах однакова логіка.

const TEXTS = {
  uk: { country: "Код країни", pick: "— оберіть країну —", need: "Оберіть країну або введіть номер з «+»" },
  ru: { country: "Код страны", pick: "— выберите страну —", need: "Выберите страну или введите номер с «+»" },
  en: { country: "Country code", pick: "— select country —", need: "Select a country or enter the number with “+”" },
};

export const phoneTexts = (lang) => TEXTS[lang] || TEXTS.uk;

// true, якщо людина ввела номер, але країну не обрала і «+» не поставила.
export const needsCountry = (iso, tel) => {
  const raw = String(tel || "").trim();
  if (!raw || raw.startsWith("@") || raw.startsWith("+")) return false;
  return !byIso(iso);
};

const PhoneField = ({
  lang = "uk",
  iso,
  onIsoChange,
  autoDetect = true,
  invalid = false,
  selectClassName = "",
  children,
}) => {
  const t = phoneTexts(lang);
  // Людина сама прибрала країну — більше не підставляємо, хай обере.
  const [cleared, setCleared] = useState(false);

  // Країну підставляємо вже у браузері, щоб серверний і клієнтський HTML збігались.
  // Після відправки форма очищується — тоді підставляємо знову.
  useEffect(() => {
    if (!autoDetect || iso || cleared) return;
    const guess = guessIso(lang);
    if (guess) onIsoChange(guess);
  }, [autoDetect, iso, cleared, lang, onIsoChange]);

  return (
    <div className={styles.row}>
      <select
        className={`${styles.select} ${selectClassName}`}
        value={iso || ""}
        onChange={(e) => {
          setCleared(e.target.value === "");
          onIsoChange(e.target.value);
        }}
        aria-label={t.country}
        aria-invalid={invalid || undefined}
        toolparamdescription="Country of the phone number, as an ISO code such as UA, PL or US. Its dialling code is added to the number automatically."
      >
        <option value="">{t.pick}</option>
        {/* Код першим: у згорнутому вигляді поле вузьке, і видно саме його.
            Прапорці тут не ставимо — Windows показує їх двома літерами замість картинки. */}
        {COUNTRIES.map((c) => (
          <option key={c.iso} value={c.iso}>
            {c.dial} {countryName(c, lang)}
          </option>
        ))}
      </select>
      <div className={styles.number}>{children}</div>
    </div>
  );
};

export default PhoneField;
