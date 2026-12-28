// Lee el código de invitación del enlace (detrás de #) y prepara el botón que abre la app.
// No hace ninguna petición ni guarda nada: el código no sale del móvil.
(function () {
  "use strict";
  var root = document.documentElement;
  function setLang(l) { root.lang = l; root.setAttribute("data-lang", l); }
  setLang(/^es\b/i.test(navigator.language || "") ? "es" : "en");
  document.querySelectorAll("[data-set]").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-set")); });
  });

  // 8 caracteres hexadecimales (los conoce el servidor) + 16 de Crockford (el secreto).
  function read() {
    var m = /^#([0-9A-F]{8})-?([0-9A-HJKMNP-TV-Z]{16})$/i.exec(location.hash);
    var code = m && (m[1] + m[2]).toUpperCase();
    document.getElementById("ok").hidden = !code;
    document.getElementById("bad").hidden = !!code;
    if (!code) return;
    document.getElementById("code").textContent = code.match(/.{4}/g).join(" ");
    // Con el paquete puesto solo puede recibirlo Bóveda, no otra app que use el mismo esquema.
    var url = "intent://invite/" + code + "#Intent;scheme=boveda;package=com.boveda.app.apk;end";
    document.querySelectorAll("a.open").forEach(function (a) { a.href = url; });
  }
  addEventListener("hashchange", read);
  read();
})();
