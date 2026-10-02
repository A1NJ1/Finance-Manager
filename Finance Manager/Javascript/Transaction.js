document.addEventListener("DOMContentLoaded", () => {
    navpan();
    modal();
    History();
    display();
   
    function navpan(){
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

    }

    function modal(){
        let Modal = document.getElementById("Mymodal");//Allows user to open modal
        let Open_Trans = document.getElementById("Add_Transaction");//Button to add Transaction history
        let Span = document.getElementsByClassName("close_Modal")[0];//Close Modal
        let add = document.getElementById("Add");

        Open_Trans.addEventListener('click' , () => {
            Modal.style.display = 'flex';//Displays it
        })
        Span.addEventListener('click', () => {
            Modal.style.display = 'none';//Closes it
        })

        

    }
    function History(){
        const add = document.getElementById("Add");

        add.addEventListener('click' , () => {
            
            const date = document.getElementById("Date").value;
            const place = document.getElementById("Place").value;
            const money = document.getElementById("Money").value;
            let array = JSON.parse(localStorage.getItem('TXN_array')) || {};
            if (!Array.isArray(array)) {
                array = [];
            }

            array.push({
                date: date,
                place: place,
                money: money
            });
            localStorage.setItem('TXN_array',JSON.stringify(array));
            display();
            
        })
    }
})

    function moneyspent(){
        const txn_array = JSON.parse(localStorage.getItem("TXN_array")) || [];
        const spent = 0;
        for( let i = 0; i < txn_array.length; i++){
            spent += Number(txn_array[i].money);
        }
        localStorage.setItem('S_money',spent.toString());
        
    }

function display() {

    const txn_array = JSON.parse(localStorage.getItem("TXN_array")) || [];

    const table = document.getElementById("Tbody");

    table.innerHTML = "";

    for (let i = 0; i < txn_array.length; i++) {

        const row = `
            <tr>
                <td>${txn_array[i].date}</td>
                <td>${txn_array[i].place}</td>
                <td>${txn_array[i].money}</td>
            </tr>
        `;

        table.innerHTML += row;
    }
}