document.addEventListener("DOMContentLoaded", function() {
  const links = document.querySelectorAll(".nav-link");

  links.forEach(link => {
    link.addEventListener("click", function(e) {
      // Aktives Element markieren
      links.forEach(l => l.classList.remove("active"));
      this.classList.add("active");
      
      // Bei Bedarf: Default-Link-Verhalten verhindern
      // e.preventDefault();
    });
  });
});
