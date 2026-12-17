(function () {
  "use strict";
  var el = document.getElementById("email-contato");
  if (!el) { return; }
  var endereco = el.getAttribute("data-u") + "@" + el.getAttribute("data-h") + "." + el.getAttribute("data-t");
  var a = document.createElement("a");
  a.href = ["mail", "to:"].join("") + endereco;
  a.textContent = endereco;
  el.textContent = "";
  el.appendChild(a);
})();
