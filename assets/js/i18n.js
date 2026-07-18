/* i18n: RU — мастер-словарь (Ольга правит здесь), DE — перевод после утверждения.
   Все тексты — ЧЕРНОВИКИ до утверждения Ольгой. */

const I18N = {
  ru: {
    "nav.cars": "Автомобили",
    "nav.how": "Как это работает",
    "nav.pay": "Оплата",
    "nav.gewerbe": "Для бизнеса",
    "nav.faq": "Вопросы",
    "nav.contact": "Контакты",

    "hero.title": "Премиум-автомобили в лизинг. В наличии.",
    "hero.sub": "Автомобили из собственного парка. Условия — построчно, до подписания.",
    "hero.cta1": "Смотреть автомобили",
    "hero.cta2": "Персональный подбор",

    "facts.1": "Собственный автопарк",
    "facts.2": "Решение принимаем сами",
    "facts.3": "Ответ в течение 24 часов",
    "facts.4": "Оплата: банк, карта, криптовалюта",

    "cars.title": "Автомобили",
    "cars.lead": "Отобранные комплектации, каждая машина — из нашего парка. Фото соответствуют конкретному автомобилю.",
    "chip.all": "Все",
    "chip.suv": "SUV",
    "chip.sport": "Спорт",
    "chip.limo": "Седан",
    "chip.electro": "Электро",
    "chip.now": "В наличии сейчас",
    "cars.note": "Бета-версия: данные и цены — примеры для демонстрации интерфейса.",
    "cars.from": "от",
    "cars.month": "€/мес",
    "cars.deposit": "Депозит",
    "badge.now": "В наличии",
    "badge.soon": "Ожидается",
    "badge.deal": "Цена снижена",

    "trans.title": "Цена полностью — до подписания",
    "trans.lead": "Каждая строка расходов видна в карточке автомобиля. Если строки нет — расходов нет.",
    "trans.li1": "Платёж, депозит и доставка — отдельными строками",
    "trans.li2": "Страховка, шины и сервис — статус «включено» у каждой позиции",
    "trans.li3": "Строка «Другие расходы: нет» — в каждом договоре",
    "bd.rate": "Ежемесячный платёж",
    "bd.deposit": "Депозит (возвращается)",
    "bd.delivery": "Доставка",
    "bd.insurance": "Страховка Vollkasko",
    "bd.tires": "Зимние шины",
    "bd.service": "Техобслуживание",
    "bd.other": "Другие расходы",
    "bd.none": "нет",
    "bd.included": "включено",
    "bd.total": "Итого в месяц",

    "ret.title": "Возврат — по протоколу",
    "ret.lead": "Состояние машины фиксируется при выдаче и приёме одинаково.",
    "ret.s1.t": "Фото-протокол при выдаче",
    "ret.s1.p": "Машина фотографируется по чек-листу. Копия — у вас.",
    "ret.s2.t": "Нормальный износ — норма",
    "ret.s2.p": "Границы описаны в договоре до подписания.",
    "ret.s3.t": "Приём по тому же чек-листу",
    "ret.s3.p": "Сравниваются два протокола. Без «внезапных» счетов.",

    "how.title": "Как это работает",
    "how.s1.t": "Выбор",
    "how.s1.p": "Каталог или персональный подбор — по вашему запросу.",
    "how.s2.t": "Условия",
    "how.s2.p": "Полный расчёт в письменном виде. Решение — в течение 24 часов.",
    "how.s3.t": "Договор и оплата",
    "how.s3.p": "Подписание онлайн. Оплата: банковский перевод, карта или криптовалюта через лицензированного провайдера.",
    "how.s4.t": "Выдача",
    "how.s4.p": "Фото-протокол, ключи, документы. В согласованную дату.",

    "trust.title": "Компания",
    "trust.lead": "Работаем в Германии с 2012 года.",
    "trust.i1.t": "Автомобили в собственности",
    "trust.i1.p": "Машины принадлежат компании — условия и решения не зависят от третьих сторон.",
    "trust.i2.t": "Немецкое юридическое лицо",
    "trust.i2.p": "Регистрация в Handelsregister с 2012 года. Договор по немецкому праву, на немецком и русском языках (юридическая сила — у немецкого текста).",
    "trust.i3.t": "Образец договора — заранее",
    "trust.i3.p": "Полный текст договора доступен до внесения любых платежей.",

    "gew.title": "Для бизнеса",
    "gew.lead": "Netto-цены, счёт на компанию, машина — в сроки, о которых договорились.",
    "gew.cta": "Запросить условия для бизнеса",

    "faq.title": "Вопросы",
    "faq.q1": "Какие машины в парке?",
    "faq.a1": "Востребованные комплектации премиум-сегмента: SUV, седаны, спорткары. Каталог показывает фактическое наличие и дату доступности каждой машины.",
    "faq.q2": "Как проходит проверка?",
    "faq.a2": "Решение принимает компания, а не банк. Запрашиваем документы, соответствующие законодательству (KYC). Ответ — в течение 24 часов.",
    "faq.q3": "Можно ли оплачивать криптовалютой?",
    "faq.a3": "Да. Платёж проходит через лицензированного платёжного провайдера ЕС с проверкой KYC; компания получает оплату в евро, вы — счёт-фактуру.",
    "faq.q4": "Что с машиной в конце срока?",
    "faq.a4": "Вернуть по фото-протоколу или выкупить — условия выкупа указываются в договоре с первого дня.",
    "faq.q5": "Есть ли скрытые платежи?",
    "faq.a5": "Нет. Все расходы перечислены построчно в карточке автомобиля и в договоре. Строка «Другие расходы: нет» — стандарт каждого договора.",

    "form.title": "Заявка",
    "form.name": "Имя",
    "form.channel": "Как с вами связаться",
    "form.channel.ph": "Номер или @username",
    "form.car": "Автомобиль",
    "form.car.any": "Подбор менеджером",
    "form.type.p": "Частное лицо",
    "form.type.g": "Бизнес",
    "form.comment": "Комментарий (необязательно)",
    "form.consent": "Согласен(на) на обработку данных для ответа на заявку (Datenschutz).",
    "form.submit": "Отправить заявку",
    "form.note": "Один ответ в выбранном вами мессенджере. Без рассылок.",
    "form.ok.t": "Заявка принята",
    "form.ok.p": "Менеджер свяжется с вами в выбранном канале. (Бета: отправка не подключена.)",

    "chat.name": "Алекс",
    "chat.role": "ИИ-ассистент · отвечает мгновенно",
    "chat.hello": "Здравствуйте! Я Алекс, ИИ-ассистент. Отвечу на вопросы о машинах, условиях и оплате. Ночью передам диалог менеджеру — он продолжит утром.",
    "chat.demo": "Это демонстрация интерфейса — в бета-версии чат не подключён.",
    "chat.ph": "Ваш вопрос…",
    "chat.send": "→",

    "footer.legal": "Impressum · Datenschutz · AGB · Widerruf — будут добавлены (чек-лист юриста)",
    "footer.beta": "Бета-версия для внутреннего просмотра. Все данные автомобилей, цены и тексты — демонстрационные примеры, не публичная оферта.",

    "detail.back": "← Все автомобили",
    "detail.avail.now": "В наличии, выдача со следующей недели",
    "detail.avail.soon": "Ожидается:",
    "detail.buyout": "Выкуп: возможен, условия фиксируются в договоре с первого дня.",
    "detail.return": "Возврат: фото-протокол при выдаче и приёме.",
    "detail.details": "подробнее",
    "spec.power": "л.с.",
    "spec.accel": "0–100 км/ч",
    "spec.fuel": "Привод/топливо"
  },

  de: {
    "nav.cars": "Fahrzeuge",
    "nav.how": "So funktioniert's",
    "nav.pay": "Zahlung",
    "nav.gewerbe": "Gewerbe",
    "nav.faq": "FAQ",
    "nav.contact": "Kontakt",

    "hero.title": "Premium-Fahrzeuge im Leasing. Sofort verfügbar.",
    "hero.sub": "Fahrzeuge aus eigenem Bestand. Alle Konditionen — Zeile für Zeile, vor der Unterschrift.",
    "hero.cta1": "Fahrzeuge ansehen",
    "hero.cta2": "Persönliche Beratung",

    "facts.1": "Eigener Fuhrpark",
    "facts.2": "Entscheidung durch uns",
    "facts.3": "Antwort innerhalb von 24 Stunden",
    "facts.4": "Zahlung: Überweisung, Karte, Krypto",

    "cars.title": "Fahrzeuge",
    "cars.lead": "Ausgewählte Konfigurationen aus eigenem Bestand. Fotos zeigen das jeweilige Fahrzeug.",
    "chip.all": "Alle",
    "chip.suv": "SUV",
    "chip.sport": "Sport",
    "chip.limo": "Limousine",
    "chip.electro": "Elektro",
    "chip.now": "Sofort verfügbar",
    "cars.note": "Beta-Version: Fahrzeugdaten und Preise sind Beispieldaten.",
    "cars.from": "ab",
    "cars.month": "€/Monat",
    "cars.deposit": "Kaution",
    "badge.now": "Sofort verfügbar",
    "badge.soon": "Erwartet",
    "badge.deal": "Preis reduziert",

    "trans.title": "Der volle Preis — vor der Unterschrift",
    "trans.lead": "Jede Kostenposition steht in der Fahrzeugkarte. Keine Zeile — keine Kosten.",
    "trans.li1": "Rate, Kaution und Überführung als einzelne Positionen",
    "trans.li2": "Versicherung, Reifen, Service — Status je Position",
    "trans.li3": "Die Zeile „Weitere Kosten: keine“ steht in jedem Vertrag",
    "bd.rate": "Monatliche Rate",
    "bd.deposit": "Kaution (erstattungsfähig)",
    "bd.delivery": "Überführung",
    "bd.insurance": "Vollkasko-Versicherung",
    "bd.tires": "Winterreifen",
    "bd.service": "Wartung & Service",
    "bd.other": "Weitere Kosten",
    "bd.none": "keine",
    "bd.included": "inklusive",
    "bd.total": "Gesamt pro Monat",

    "ret.title": "Rückgabe — nach Protokoll",
    "ret.lead": "Der Fahrzeugzustand wird bei Übergabe und Rücknahme gleich dokumentiert.",
    "ret.s1.t": "Foto-Protokoll bei Übergabe",
    "ret.s1.p": "Das Fahrzeug wird nach Checkliste dokumentiert. Eine Kopie erhalten Sie.",
    "ret.s2.t": "Normale Abnutzung ist normal",
    "ret.s2.p": "Die Grenzen stehen im Vertrag — vor der Unterschrift.",
    "ret.s3.t": "Rücknahme nach derselben Checkliste",
    "ret.s3.p": "Zwei Protokolle werden verglichen. Keine überraschenden Rechnungen.",

    "how.title": "So funktioniert's",
    "how.s1.t": "Auswahl",
    "how.s1.p": "Katalog oder persönliche Beratung — nach Ihrer Anfrage.",
    "how.s2.t": "Konditionen",
    "how.s2.p": "Vollständige Kalkulation schriftlich. Entscheidung innerhalb von 24 Stunden.",
    "how.s3.t": "Vertrag & Zahlung",
    "how.s3.p": "Abschluss online. Zahlung per Überweisung, Karte oder Kryptowährung über einen lizenzierten Zahlungsdienstleister.",
    "how.s4.t": "Übergabe",
    "how.s4.p": "Foto-Protokoll, Schlüssel, Unterlagen. Zum vereinbarten Termin.",

    "trust.title": "Unternehmen",
    "trust.lead": "In Deutschland tätig seit 2012.",
    "trust.i1.t": "Fahrzeuge im Eigenbestand",
    "trust.i1.p": "Die Fahrzeuge gehören dem Unternehmen — Konditionen und Entscheidungen hängen nicht von Dritten ab.",
    "trust.i2.t": "Deutsche Gesellschaft",
    "trust.i2.p": "Eingetragen im Handelsregister seit 2012. Vertrag nach deutschem Recht, auf Deutsch und Russisch (maßgeblich ist der deutsche Text).",
    "trust.i3.t": "Vertragsmuster vorab",
    "trust.i3.p": "Der vollständige Vertragstext ist vor jeder Zahlung verfügbar.",

    "gew.title": "Für Gewerbekunden",
    "gew.lead": "Netto-Preise, Rechnung auf das Unternehmen, Fahrzeug zum vereinbarten Termin.",
    "gew.cta": "Gewerbe-Konditionen anfragen",

    "faq.title": "Häufige Fragen",
    "faq.q1": "Welche Fahrzeuge sind im Bestand?",
    "faq.a1": "Gefragte Konfigurationen im Premium-Segment: SUV, Limousinen, Sportwagen. Der Katalog zeigt die tatsächliche Verfügbarkeit jedes Fahrzeugs.",
    "faq.q2": "Wie läuft die Prüfung ab?",
    "faq.a2": "Die Entscheidung trifft das Unternehmen, nicht eine Bank. Wir fordern die gesetzlich erforderlichen Unterlagen an (KYC). Antwort innerhalb von 24 Stunden.",
    "faq.q3": "Ist die Zahlung mit Kryptowährung möglich?",
    "faq.a3": "Ja. Die Zahlung läuft über einen lizenzierten Zahlungsdienstleister in der EU mit KYC-Prüfung; das Unternehmen erhält Euro, Sie erhalten eine Rechnung.",
    "faq.q4": "Was passiert am Ende der Laufzeit?",
    "faq.a4": "Rückgabe nach Foto-Protokoll oder Kauf — die Kaufkonditionen stehen ab dem ersten Tag im Vertrag.",
    "faq.q5": "Gibt es versteckte Kosten?",
    "faq.a5": "Nein. Alle Kosten stehen Zeile für Zeile in der Fahrzeugkarte und im Vertrag. Die Zeile „Weitere Kosten: keine“ ist Standard in jedem Vertrag.",

    "form.title": "Anfrage",
    "form.name": "Name",
    "form.channel": "Wie erreichen wir Sie",
    "form.channel.ph": "Nummer oder @username",
    "form.car": "Fahrzeug",
    "form.car.any": "Beratung durch Manager",
    "form.type.p": "Privat",
    "form.type.g": "Gewerbe",
    "form.comment": "Kommentar (optional)",
    "form.consent": "Ich stimme der Datenverarbeitung zur Beantwortung meiner Anfrage zu (Datenschutz).",
    "form.submit": "Anfrage senden",
    "form.note": "Eine Antwort über Ihren gewählten Kanal. Kein Newsletter.",
    "form.ok.t": "Anfrage erhalten",
    "form.ok.p": "Ein Manager meldet sich über Ihren gewählten Kanal. (Beta: Versand nicht aktiv.)",

    "chat.name": "Alex",
    "chat.role": "KI-Assistent · antwortet sofort",
    "chat.hello": "Guten Tag! Ich bin Alex, KI-Assistent. Ich beantworte Fragen zu Fahrzeugen, Konditionen und Zahlung. Nachts übergebe ich an einen Manager — er antwortet am Morgen.",
    "chat.demo": "Dies ist eine Interface-Demo — im Beta-Modus ist der Chat nicht verbunden.",
    "chat.ph": "Ihre Frage…",
    "chat.send": "→",

    "footer.legal": "Impressum · Datenschutz · AGB · Widerruf — folgen (juristische Prüfung)",
    "footer.beta": "Beta-Version zur internen Ansicht. Alle Fahrzeugdaten, Preise und Texte sind Beispieldaten, kein Angebot.",

    "detail.back": "← Alle Fahrzeuge",
    "detail.avail.now": "Sofort verfügbar, Übergabe ab nächster Woche",
    "detail.avail.soon": "Erwartet:",
    "detail.buyout": "Kauf: möglich, Konditionen stehen ab dem ersten Tag im Vertrag.",
    "detail.return": "Rückgabe: Foto-Protokoll bei Übergabe und Rücknahme.",
    "detail.details": "Details",
    "spec.power": "PS",
    "spec.accel": "0–100 km/h",
    "spec.fuel": "Antrieb"
  }
};

let LANG = localStorage.getItem("lang") || "de";

function t(key) {
  return (I18N[LANG] && I18N[LANG][key]) || I18N.de[key] || key;
}

function applyI18n() {
  document.documentElement.lang = LANG;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-ph]").forEach(el => {
    el.placeholder = t(el.dataset.i18nPh);
  });
  document.querySelectorAll(".lang button").forEach(b => {
    b.classList.toggle("active", b.dataset.lang === LANG);
  });
}

function setLang(l) {
  LANG = l;
  localStorage.setItem("lang", l);
  applyI18n();
  if (typeof onLangChange === "function") onLangChange();
}
