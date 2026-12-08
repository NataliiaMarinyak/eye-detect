"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { getQuiz, quizSteps, estimateQuiz } from "@/data/quizData";
import { track, attributionForLead } from "@/helpers/analytics";
import { sendToTelegram } from "@/helpers/sendToTelegram";
import { byIso, composePhone } from "@/data/countryCodes";
import PhoneField, { phoneTexts, needsCountry } from "@/components/PhoneField/PhoneField";
import styles from "./PriceQuiz.module.scss";

// Вікно квіза. Відкривається подією window "eye:open-quiz" (кнопки PriceQuizBtn)
// або посиланням з #quiz у адресі. Змонтоване один раз у layout.
import { OPEN_QUIZ_EVENT } from "./quizEvent";

const TEL = "+380686833368";
const TEL_H = "+380 68 68 333 68";
// Позначка в заявці, коли людина не залишила контакт.
const NO_CONTACT = "Контакт не вказано";
// Індекс каналу Telegram у t.contact.channels (однаковий для всіх мов).
const TELEGRAM = 1;
// Підпис форми контактів для ШІ-агентів (декларативний WebMCP, як у OrderForm). Форма з'являється
// лише на останньому кроці, після п'яти питань; на її роботу атрибути не впливають.
const TOOL_DESCRIPTION =
  "Final step of the test price calculator. After the five questions in this dialog are answered, enter a name and a contact to receive the exact price of an EyeDetect or online VerifEye lie detector test and the available dates. The specialist replies 24/7, usually within 15-30 minutes.";

const PriceQuiz = ({ lang = "uk" }) => {
  const t = getQuiz(lang);
  const pt = phoneTexts(lang);
  const [open, setOpen] = useState(false);
  const [cur, setCur] = useState(0); // 0..4 питання, 5 форма, 6 подяка
  const [branch, setBranch] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [idx, setIdx] = useState([]);
  const [form, setForm] = useState({ name: "", phone: "", country: "", channel: 0 });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | fail
  const openedFrom = useRef("");
  const dialogRef = useRef(null);

  const steps = useMemo(() => quizSteps(t, branch), [t, branch]);
  // Якщо замість номера вписали @username у Telegram — код країни не потрібен.
  const isUsername = form.phone.trim().startsWith("@");

  const setCountry = useCallback((iso) => setForm((f) => ({ ...f, country: iso })), []);

  const reset = () => {
    setCur(0);
    setBranch(null);
    setAnswers([]);
    setIdx([]);
    setErrors({});
    setStatus("idle");
  };

  const show = useCallback((from = "") => {
    openedFrom.current = from || window.location.pathname;
    setOpen(true);
    track("quiz_open", { quiz_page: openedFrom.current });
  }, []);

  useEffect(() => {
    const onOpen = (e) => show(e.detail?.from);
    window.addEventListener(OPEN_QUIZ_EVENT, onOpen);
    if (window.location.hash === "#quiz") show();
    const onHash = () => window.location.hash === "#quiz" && show();
    window.addEventListener("hashchange", onHash);
    return () => {
      window.removeEventListener(OPEN_QUIZ_EVENT, onOpen);
      window.removeEventListener("hashchange", onHash);
    };
  }, [show]);

  const close = useCallback(() => {
    setOpen(false);
    if (window.location.hash === "#quiz") history.replaceState(null, "", window.location.pathname + window.location.search);
    if (cur === 6) reset();
  }, [cur]);

  // Блокуємо прокрутку сторінки і закриваємо по Escape
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.classList.add("quiz-open");
    const onKey = (e) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    dialogRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
      document.documentElement.classList.remove("quiz-open");
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  const choose = (value, label, i) => {
    setAnswers([...answers.slice(0, cur), label]);
    setIdx([...idx.slice(0, cur), i]);
    if (cur === 0) setBranch(value);
    track("quiz_step", { step: cur + 1, answer: label });
    setTimeout(() => setCur((c) => c + 1), 180);
  };

  const back = () => setCur((c) => Math.max(0, c - 1));

  const submit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = t.contact.errName;
    // Рішення власника 16.09.2026: обов'язкове лише ім'я, телефон без перевірок формату
    // (у різних країнах формати різні). З 08.12.2026 просимо тільки код країни —
    // без нього в заявку приходить номер, за яким незрозуміло, куди дзвонити.
    if (needsCountry(form.country, form.phone)) errs.country = pt.need;
    setErrors(errs);
    if (Object.keys(errs).length) return;

    // Номер відправляємо повністю: код країни + те, що ввела людина.
    const contact = composePhone(byIso(form.country)?.dial, form.phone);

    setStatus("sending");
    // Заявка завжди українською, щоб спеціаліст читав однаково з будь-якої мовної версії
    const uk = getQuiz("uk");
    const ukSteps = quizSteps(uk, branch);
    const optLabel = (o) => (typeof o === "string" ? o : o?.l);
    const lines = ukSteps.map((st, i) => `${st.k}: ${optLabel(st.o?.[idx[i]]) || "—"}`);
    const comment = [
      ...lines,
      `Зв'язок: ${uk.contact.channels[form.channel]}`,
      lang !== "uk" ? `Мова сайту: ${lang.toUpperCase()}` : null,
      `Розрахунок: ${estimateQuiz(branch, idx)}`,
      `Відкрито на: ${openedFrom.current}`,
    ].filter(Boolean).join("\n");

    const lead = {
      name: form.name.trim(),
      tel: contact || NO_CONTACT,
      channel: form.channel === TELEGRAM ? "telegram" : "",
      comment,
      service: "Квіз: розрахунок вартості",
    };
    // Та сама відправка, що й у формі контактів (/api/lead → Telegram). Одна повторна спроба при збої мережі.
    let ok = await sendToTelegram(lead);
    if (!ok) { await new Promise((r) => setTimeout(r, 1200)); ok = await sendToTelegram(lead); }
    if (ok) {
      track("lead_quiz", { lead_branch: branch, lead_format: ["online", "office", "visit", "unsure"][idx[3]] || "", lead_source: attributionForLead().source });
      setStatus("idle");
      setCur(6);
    } else {
      setStatus("fail");
    }
  };

  if (!open) return null;

  const phoneInput = (
    <input
      type="text"
      name="phone"
      inputMode={form.channel === TELEGRAM ? "text" : "tel"}
      autoComplete="tel"
      maxLength={40}
      toolparamdescription="Phone number without the country code, for example 67 123 45 67 — the code comes from the country field next to it. A number entered in full with a leading + is kept as typed. A Telegram @username is also accepted if Telegram is the chosen contact channel. Optional."
      value={form.phone}
      onChange={(e) => setForm({ ...form, phone: e.target.value })}
      aria-invalid={!!errors.country}
    />
  );

  return (
    <div className={styles.overlay} onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <div className={styles.dialog} role="dialog" aria-modal="true" aria-label={t.headline} tabIndex={-1} ref={dialogRef}>
        <div className={styles.top}>
          <span />
          <button type="button" className={styles.close} onClick={close} aria-label={t.close}>×</button>
        </div>

        {cur < 5 && (
          <div className={styles.body} key={cur}>
            {cur === 0 && <p className={styles.headline}>{t.headline}</p>}
            <h2 className={styles.q}>{steps[cur].q}</h2>
            <ul className={styles.options}>
              {steps[cur].o.map((opt, oi) => {
                const label = typeof opt === "string" ? opt : opt.l;
                const value = typeof opt === "string" ? opt : opt.v;
                const selected = answers[cur] === label;
                return (
                  <li key={label}>
                    <button type="button" className={`${styles.option} ${selected ? styles.selected : ""}`} onClick={() => choose(value, label, oi)}>
                      {typeof opt !== "string" && <span className={styles.icon} aria-hidden="true">{opt.i}</span>}
                      <span>{label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <p className={styles.gift}>🎁 {t.gift}</p>
            {cur > 0 && (
              <div className={styles.footer}>
                <button type="button" className={styles.back} onClick={back}>← {t.back}</button>
              </div>
            )}
          </div>
        )}

        {cur === 5 && (
          <form className={styles.body} onSubmit={submit} noValidate toolname="calculate_test_price" tooldescription={TOOL_DESCRIPTION}>
            <h2 className={styles.q}>{t.contact.title}</h2>
            <label className={styles.field}>
              <span className={styles.label}>{t.contact.name}</span>
              <input
                type="text"
                name="name"
                autoComplete="name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                aria-invalid={!!errors.name}
                toolparamdescription="Name of the person, as the specialist should address them. Required."
              />
              {errors.name && <span className={styles.error}>{errors.name}</span>}
            </label>

            <div className={styles.field}>
              <span className={styles.label}>{t.contact.phone}</span>
              {isUsername ? (
                phoneInput
              ) : (
                <PhoneField lang={lang} iso={form.country} onIsoChange={setCountry} invalid={!!errors.country}>
                  {phoneInput}
                </PhoneField>
              )}
              {errors.country && <span className={styles.error}>{errors.country}</span>}
              {!errors.country && form.channel === TELEGRAM && <span className={styles.hint}>{t.contact.phoneTgHint}</span>}
            </div>

            <div className={styles.field}>
              <span className={styles.label}>{t.contact.channelTitle}</span>
              <div className={styles.channels} role="radiogroup">
                {t.contact.channels.map((c, i) => (
                  <button type="button" role="radio" aria-checked={form.channel === i} key={c} className={`${styles.channel} ${form.channel === i ? styles.selected : ""}`} onClick={() => setForm({ ...form, channel: i })}>{c}</button>
                ))}
              </div>
            </div>

            <button type="submit" className={styles.submit} disabled={status === "sending"}>
              {status === "sending" ? t.contact.sending : t.contact.button}
            </button>
            {status === "fail" && (
              <p className={styles.error}>{t.contact.fail}<a href={`tel:${TEL}`}>{TEL_H}</a></p>
            )}
            <p className={styles.note}>🎁 {t.gift}. <a href={lang === "uk" ? "/privacy-policy" : `/${lang}/privacy-policy`} target="_blank" rel="noopener noreferrer">{t.contact.privacy}</a></p>
            <div className={styles.footer}>
              <button type="button" className={styles.back} onClick={back}>← {t.back}</button>
            </div>
          </form>
        )}

        {cur === 6 && (
          <div className={styles.body}>
            <div className={styles.doneIcon} aria-hidden="true">✓</div>
            <h2 className={styles.q}>{t.done.title}</h2>
            <p className={styles.sub}>{t.done.text}<a href={`tel:${TEL}`}>{TEL_H}</a></p>
            <div className={styles.doneActions}>
              <a className={styles.submit} href={`tel:${TEL}`}>{t.done.call}</a>
              <button type="button" className={styles.secondary} onClick={close}>{t.done.close}</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PriceQuiz;
