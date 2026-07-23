document.addEventListener("DOMContentLoaded", () => {

    var openBtn = document.getElementById("Open");
    var navPane = document.getElementById("Nav_Pane");
    var closeBtn = document.getElementById("Close");

    openBtn.addEventListener("click", () => {
        navPane.classList.add("show");
    });

    closeBtn.addEventListener("click", () => {
        navPane.classList.remove("show");
    });

});