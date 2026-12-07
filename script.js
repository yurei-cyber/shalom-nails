(() => {
  "use strict";

  const translations = {
    pt: {
      skip: "Ir ao conteúdo",
      menu: "Menu",
      "nav.especialidades": "Especialidades",
      "nav.portfolio": "Portfólio",
      "nav.precos": "Tabela de Preços",
      "nav.localizacao": "Localização",
      "nav.agendamento": "Agendamento",
      "cta.book": "Agendar no Instagram",
      "cta.bookPrimary": "Agendar via Instagram Direct",
      "cta.note": "Reservas pelo Direct do Instagram",
      "hero.eyebrow": "Nail designer · Hamamatsu",
      "hero.designer": "Mayara Araki",
      "hero.place": "Hamamatsu, Shizuoka (Takaokanishi)",
      "hero.lead": "Cuidado sofisticado para unhas naturais e designs delicados.",
      "hero.scroll": "Explorar",
      "esp.kicker": "O que oferecemos",
      "esp.title": "Especialidades",
      "esp.lead": "Técnica precisa, acabamento limpo e designs pensados para o dia a dia.",
      "esp.item1.title": "Técnicas russas",
      "esp.item1.desc": "Manicure russa com atenção aos detalhes cuticulares e acabamento impecável.",
      "esp.item1.alt": "Acabamento de unhas — técnicas Shalom Nails spa",
      "esp.item2.title": "Alongamento natural",
      "esp.item2.desc": "Extensões que respeitam a forma da unha, com leveza e resistência.",
      "esp.item2.alt": "Alongamento de unhas — Shalom Nails spa",
      "esp.item3.title": "Designs delicados",
      "esp.item3.desc": "Arte sutil, brilhos e detalhes elegantes sem exagero.",
      "esp.item3.alt": "Design detalhado de unhas — Shalom Nails spa",
      "esp.rating": "Avaliação Google",
      "portfolio.kicker": "Trabalhos reais",
      "portfolio.title": "Portfólio",
      "portfolio.lead": "Seleção recente do Instagram @shalom.nsp — toque para ver o post.",
      "portfolio.more": "Ver mais no Instagram",
      "precos.kicker": "Investimento",
      "precos.title": "Tabela de Preços",
      "precos.lead": "Valores em iene. O preço pode variar conforme o design escolhido.",
      "precos.col.service": "Serviço",
      "precos.col.price": "Preço",
      "precos.banho": "Banho em gel",
      "precos.blindagem": "Blindagem",
      "precos.esmalte": "Esmaltação em gel",
      "precos.design": "Com design",
      "precos.along": "Alongamento",
      "precos.alongDesign": "Alongamento com design",
      "precos.pedi": "Pedicure",
      "precos.remover": "Remover gel",
      "precos.removerOutro": "Remover de outro salão",
      "precos.note": "* O valor final pode variar de acordo com o design.",
      "loc.kicker": "Visite-nos",
      "loc.title": "Localização",
      "loc.address":
        "〒433-8118 Shizuoka, Hamamatsu, Chuo Ward, Takaokanishi, 1 Chome-14-5 内田ビル 101",
      "loc.maps": "Abrir no Google Maps",
      "book.kicker": "Reserve seu horário",
      "book.title": "Agendamento",
      "book.lead": "Envie uma mensagem no Instagram Direct ou no WhatsApp para escolher horário e serviço.",
      "footer.rights": "© Shalom Nails spa. Todos os direitos reservados.",
    },
    ja: {
      skip: "本文へスキップ",
      menu: "メニュー",
      "nav.especialidades": "スペシャリティ",
      "nav.portfolio": "ポートフォリオ",
      "nav.precos": "料金表",
      "nav.localizacao": "アクセス",
      "nav.agendamento": "ご予約",
      "cta.book": "Instagramで予約",
      "cta.bookPrimary": "インスタグラムDMで予約",
      "cta.note": "ご予約はインスタグラムのDMで受け付けています",
      "hero.eyebrow": "ネイルデザイナー · 浜松",
      "hero.designer": "Mayara Araki",
      "hero.place": "静岡県浜松市（高丘西）",
      "hero.lead": "ナチュラルな爪と繊細なデザインのための、洗練されたネイルケア。",
      "hero.scroll": "詳しく見る",
      "esp.kicker": "サービス",
      "esp.title": "スペシャリティ",
      "esp.lead": "精密な技術とクリーンな仕上がり。日常に寄り添うデザイン。",
      "esp.item1.title": "ロシア式テクニック",
      "esp.item1.desc": "キューティクルまで丁寧に整えるロシア式マニキュアと美しい仕上げ。",
      "esp.item1.alt": "シャロームネイルズの仕上がり",
      "esp.item2.title": "ナチュラルエクステンション",
      "esp.item2.desc": "爪の形を活かした、軽やかで丈夫な長さ出し。",
      "esp.item2.alt": "長さ出しのネイル",
      "esp.item3.title": "繊細なデザイン",
      "esp.item3.desc": "控えめなアート、輝き、上品なディテール。",
      "esp.item3.alt": "デザインネイル",
      "esp.rating": "Google評価",
      "portfolio.kicker": "実例",
      "portfolio.title": "ポートフォリオ",
      "portfolio.lead": "Instagram @shalom.nsp の最近の投稿 — タップで投稿を開きます。",
      "portfolio.more": "Instagramでもっと見る",
      "precos.kicker": "料金",
      "precos.title": "料金表",
      "precos.lead": "表示は円建ての目安です。デザインにより料金が変動する場合があります。",
      "precos.col.service": "メニュー",
      "precos.col.price": "料金",
      "precos.banho": "ジェルバス",
      "precos.blindagem": "ブラインダージェム（補強）",
      "precos.esmalte": "ジェルカラー",
      "precos.design": "デザイン付き",
      "precos.along": "スカルプ／長さ出し",
      "precos.alongDesign": "長さ出し＋デザイン",
      "precos.pedi": "ペディキュア",
      "precos.remover": "ジェルオフ",
      "precos.removerOutro": "他店ジェルオフ",
      "precos.note": "※デザイン内容により料金が変わる場合があります。",
      "loc.kicker": "アクセス",
      "loc.title": "所在地",
      "loc.address":
        "〒433-8118 静岡県浜松市中央区高丘西1丁目14-5 内田ビル 101",
      "loc.maps": "Googleマップで開く",
      "book.kicker": "ご予約",
      "book.title": "アポイントメント",
      "book.lead": "ご希望の日時とメニューを、InstagramのDMまたはWhatsAppでお送りください。",
      "footer.rights": "© Shalom Nails spa. All rights reserved.",
    },
  };

  const html = document.documentElement;
  const langButtons = document.querySelectorAll(".lang-btn");
  const menuToggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("nav");
  const header = document.querySelector(".site-header");
  const storageKey = "shalom-nails-lang";

  function mapSrcFor(lang) {
    const hl = lang === "ja" ? "ja" : "pt";
    return `https://maps.google.com/maps?q=34.739,137.726&z=16&hl=${hl}&output=embed`;
  }

  function applyLanguage(lang) {
    const dict = translations[lang] || translations.pt;
    html.lang = lang === "ja" ? "ja" : "pt";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key] != null) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (key && dict[key] != null) {
        el.setAttribute("aria-label", dict[key]);
      }
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      const key = el.getAttribute("data-i18n-alt");
      if (key && dict[key] != null) {
        el.setAttribute("alt", dict[key]);
      }
    });

    const map = document.getElementById("studio-map");
    if (map) {
      const next = mapSrcFor(lang);
      if (map.getAttribute("src") !== next) {
        map.setAttribute("src", next);
      }
    }

    langButtons.forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    try {
      localStorage.setItem(storageKey, lang);
    } catch (_) {
      /* ignore */
    }
  }

  function closeMenu() {
    if (!nav || !menuToggle) return;
    nav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.dataset.lang || "pt");
    });
  });

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const open = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", open ? "false" : "true");
      nav.classList.toggle("is-open", !open);
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  let initial = "pt";
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === "pt" || saved === "ja") initial = saved;
  } catch (_) {
    /* ignore */
  }

  applyLanguage(initial);
})();
