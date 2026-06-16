window.setTheme = function(theme) {
    document.body.classList.remove("dark");
    document.body.classList.remove("light");

    document.body.classList.add(theme);
}

   window.onload = function() {
    document.body.classList.add("dark");
   }