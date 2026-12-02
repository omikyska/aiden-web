// Najdi tlačítko podle jeho id
const tlacitko = document.getElementById("start");

// Když na něj někdo klikne, přejdi na stránku s menu
tlacitko.addEventListener("click", function () {
  window.location.href = "menu.html";
});
