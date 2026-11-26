// ✏️ EDITE AQUI: link de destino
var LINK = "#";
document.querySelectorAll(".main-link").forEach(function (a) { a.href = LINK; });
var gate = document.getElementById("gate");
try { if (localStorage.getItem("age18") === "1") gate.classList.add("hidden"); } catch (e) {}
document.getElementById("yes").addEventListener("click", function () {
  try { localStorage.setItem("age18", "1"); } catch (e) {}
  gate.classList.add("hidden");
});
