document.addEventListener("DOMContentLoaded", () => {

    let openBtn = document.getElementById("Open");
    let navPane = document.getElementById("Nav_Pane");
    let closeBtn = document.getElementById("Close");
    let Title = document.getElementById("title");

    openBtn.addEventListener("click", () => {//Opens navigation panel
        navPane.classList.add("show");
        Title.style.display = 'none'
    });

    closeBtn.addEventListener("click", () => {//Closes Navigation panel
        navPane.classList.remove("show");
        Title.style.display = 'block';
    });

    
    function Expenses(){
        const String_Money = localStorage.getItem('S_money');
        const Spending = parseInt(String_Money, 10); 
        document.getElementById('Expenses').innerHTML = Spending;

    }
    Expenses();


});