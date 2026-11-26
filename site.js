(function () {
  var STORAGE_KEY = "flou-lang";

  var copy = {
    en: {
      docHome: "Flou — AI image and video pipelines on your Mac",
      docPrivacy: "Privacy — Flou",
      descHome:
        "Flou builds AI image and video production pipelines that run locally on your Mac. For studios and agencies. Coming early 2027 to the Mac App Store.",
      descPrivacy:
        "The Flou website collects no personal data. No analytics, cookies, forms, or third-party trackers.",
      "brand.home": "Flou, home",
      skip: "Skip to content",
      "lang.label": "Language",
      "hero.eyebrow": "For studios and agencies",
      "hero.lede": "AI image and video production pipelines that run locally on your Mac.",
      "what.title": "What it does",
      "what.1.title": "Runs locally on your Mac",
      "what.1.body":
        "The work stays on the Macs you already own. Privacy, control of your assets, and no per-generation cloud costs.",
      "what.2.title": "Production pipelines for image and video",
      "what.2.body": "Pipelines for stills and motion, shaped for the way a production team works.",
      "what.3.title": "Built for studios and agencies",
      "what.3.body":
        "For audiovisual production companies and creative agencies in Latin America and the United States.",
      "arrival.title": "Coming early 2027 to the Mac App Store.",
      "arrival.sub": "Sold as software licenses and subscriptions.",
      "contact.label": "Contact",
      "footer.privacy": "Privacy",
      "privacy.title": "Privacy",
      "privacy.lead": "This site collects no personal data.",
      "privacy.p1":
        "flouai.app is a static page. It does not use analytics, advertising, cookies, or third-party trackers. There are no forms, accounts, or content embedded from other sites.",
      "privacy.p2a": "If you write to",
      "privacy.p2b":
        ", that message is handled by your own mail app and by whoever reads that inbox. This page does not receive or store it.",
      "privacy.p3":
        "Your language choice, English or Spanish, is saved only in this browser so the page can open in the same language next time. It is not sent anywhere.",
      "privacy.back": "Back to Flou"
    },
    es: {
      docHome: "Flou — Pipelines de imagen y video con IA en tu Mac",
      docPrivacy: "Privacidad — Flou",
      descHome:
        "Flou crea pipelines de producción de imagen y video con IA que se ejecutan en local en tu Mac. Para estudios y agencias. A inicios de 2027 en la Mac App Store.",
      descPrivacy:
        "El sitio de Flou no recopila datos personales. Sin analítica, cookies, formularios ni rastreadores de terceros.",
      "brand.home": "Flou, inicio",
      skip: "Saltar al contenido",
      "lang.label": "Idioma",
      "hero.eyebrow": "Para estudios y agencias",
      "hero.lede": "Pipelines de producción de imagen y video con IA, en tu propio Mac.",
      "what.title": "Qué hace",
      "what.1.title": "Se ejecuta en local en tu Mac",
      "what.1.body":
        "El trabajo queda en los Mac que ya tienes. Privacidad, control de tu material y sin costos por generación en la nube.",
      "what.2.title": "Pipelines de producción para imagen y video",
      "what.2.body":
        "Pipelines para imagen fija y video, pensados para la forma en que trabaja un equipo de producción.",
      "what.3.title": "Hecho para estudios y agencias",
      "what.3.body":
        "Para productoras audiovisuales y agencias creativas en América Latina y Estados Unidos.",
      "arrival.title": "A inicios de 2027 en la Mac App Store.",
      "arrival.sub": "Se vende como licencias de software y suscripciones.",
      "contact.label": "Contacto",
      "footer.privacy": "Privacidad",
      "privacy.title": "Privacidad",
      "privacy.lead": "Este sitio no recopila datos personales.",
      "privacy.p1":
        "flouai.app es una página estática. No usa analítica, publicidad, cookies ni rastreadores de terceros. No hay formularios, cuentas ni contenido incrustado de otros sitios.",
      "privacy.p2a": "Si escribes a",
      "privacy.p2b":
        ", el mensaje lo gestiona tu aplicación de correo y quien lee esa bandeja. Esta página no lo recibe ni lo guarda.",
      "privacy.p3":
        "La elección de idioma, inglés o español, se guarda solo en este navegador para abrir la página en el mismo idioma la próxima vez. No se envía a ningún servidor.",
      "privacy.back": "Volver a Flou"
    }
  };

  function storedLang() {
    try {
      var value = localStorage.getItem(STORAGE_KEY);
      if (value === "en" || value === "es") return value;
    } catch (err) {}
    return "en";
  }

  function apply(lang) {
    var strings = copy[lang] || copy.en;
    var page = document.body.getAttribute("data-page") || "home";
    var title = page === "privacy" ? strings.docPrivacy : strings.docHome;
    var description = page === "privacy" ? strings.descPrivacy : strings.descHome;

    document.documentElement.lang = lang === "es" ? "es" : "en";
    document.title = title;

    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", description);

    var ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", description);

    var twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc) twDesc.setAttribute("content", description);

    var ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", title);

    var twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.setAttribute("content", title);

    var ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) ogLocale.setAttribute("content", lang === "es" ? "es_419" : "en_US");

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(strings, key)) {
        nodes[i].textContent = strings[key];
      }
    }

    var ariaNodes = document.querySelectorAll("[data-i18n-aria]");
    for (var j = 0; j < ariaNodes.length; j++) {
      var ariaKey = ariaNodes[j].getAttribute("data-i18n-aria");
      if (Object.prototype.hasOwnProperty.call(strings, ariaKey)) {
        ariaNodes[j].setAttribute("aria-label", strings[ariaKey]);
      }
    }

    var buttons = document.querySelectorAll("[data-set-lang]");
    for (var k = 0; k < buttons.length; k++) {
      var active = buttons[k].getAttribute("data-set-lang") === lang;
      buttons[k].setAttribute("aria-pressed", active ? "true" : "false");
    }
  }

  function setLang(lang) {
    if (!copy[lang]) return;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (err) {}
    apply(lang);
  }

  var controls = document.querySelectorAll("[data-set-lang]");
  for (var n = 0; n < controls.length; n++) {
    controls[n].addEventListener("click", function () {
      setLang(this.getAttribute("data-set-lang"));
    });
  }

  apply(storedLang());
})();
