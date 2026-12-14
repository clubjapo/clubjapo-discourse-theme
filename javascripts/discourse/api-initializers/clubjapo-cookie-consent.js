import { apiInitializer } from "discourse/lib/api";

// Aviso de cookies común de ClubJapo: «Acepto y sigo gratis» o «Rechazo y me
// hago VIP». Es el mismo archivo en todos los sitios (portada, eventos, foro,
// Studio, Garage y tienda) y lo sirve Studio: repo clubjapostudio,
// public/cj-consent.js. Guarda la decisión en cj_cookie_consent (dominio
// .clubjapo.com, v: 2).
//
// Aquí: Google Analytics con modo de consentimiento (antes estaba en el
// componente «ClubJapo Overrides» del admin), el pase de los VIP del foro y
// el botón «Cookies» para volver a abrir el aviso.
//
// La CSP del foro (nonce + strict-dynamic) permite el script de Studio porque
// lo inserta este script del tema, que sí es de confianza.
const COOKIE = "cj_cookie_consent";
const GA_ID = "G-WSRLXC853J";
const SCRIPT_URL = "https://studio.clubjapo.com/cj-consent.js";
const VIP_GROUP = "vip";
const VIP_PASS_DAYS = 30;

function readConsent() {
  const match = document.cookie.match(new RegExp(`(?:^|; )${COOKIE}=([^;]*)`));
  if (!match) {
    return null;
  }
  try {
    const consent = JSON.parse(decodeURIComponent(match[1]));
    if (!consent || consent.v !== 2) {
      return null;
    }
    if (consent.exp && !(Date.parse(consent.exp) > Date.now())) {
      return null;
    }
    return consent;
  } catch {
    return null;
  }
}

function signals(consent) {
  const analytics = !!consent?.analytics;
  const marketing = !!consent?.marketing;
  return {
    analytics_storage: analytics ? "granted" : "denied",
    ad_storage: marketing ? "granted" : "denied",
    ad_user_data: marketing ? "granted" : "denied",
    ad_personalization: marketing ? "granted" : "denied",
  };
}

// Un VIP con la sesión del foro iniciada no ve el aviso en ningún sitio:
// se le guarda «VIP, sin cookies» 30 días, y se renueva en cada visita.
function grantVipPass(user) {
  const groups = user?.groups || [];
  const isVip = groups.some((g) => String(g?.name || "").toLowerCase() === VIP_GROUP);
  if (!isVip) {
    return false;
  }
  const current = readConsent();
  if (current && !current.vip) {
    return false; // ya decidió aceptar: se respeta.
  }
  const now = Date.now();
  const exp = now + VIP_PASS_DAYS * 24 * 60 * 60 * 1000;
  const value = encodeURIComponent(
    JSON.stringify({
      v: 2,
      necessary: true,
      analytics: false,
      marketing: false,
      vip: true,
      exp: new Date(exp).toISOString(),
      ts: new Date(now).toISOString(),
    })
  );
  document.cookie = `${COOKIE}=${value}; domain=.clubjapo.com; path=/; max-age=${VIP_PASS_DAYS * 24 * 60 * 60}; SameSite=Lax; Secure`;
  return true;
}

export default apiInitializer((api) => {
  grantVipPass(api.getCurrentUser());

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = window.gtag || gtag;
  if (!window.__cjGaLoaded) {
    window.__cjGaLoaded = true;
    gtag("consent", "default", signals(readConsent()));
    const ga = document.createElement("script");
    ga.async = true;
    ga.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
    document.head.appendChild(ga);
    gtag("js", new Date());
    gtag("config", GA_ID, { cookieDomain: "auto" });
  }

  window.addEventListener("cj:consent-changed", (event) => {
    gtag("consent", "update", signals(event.detail));
  });

  if (!document.getElementById("cj-consent-script")) {
    const script = document.createElement("script");
    script.id = "cj-consent-script";
    script.src = SCRIPT_URL;
    script.defer = true;
    document.body.appendChild(script);
  }

  if (!document.getElementById("cj-cookie-reopen")) {
    const button = document.createElement("button");
    button.id = "cj-cookie-reopen";
    button.type = "button";
    button.textContent = "Cookies";
    button.addEventListener("click", () => {
      window.dispatchEvent(new Event("cj:open-cookie-settings"));
    });
    document.body.appendChild(button);
  }
});
