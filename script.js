let btnDark = document.getElementById("myBtn");
let btnWhite =document.getElementById("yourBtn")


function pressMe() {
    alert("Ты хотел тёмный режим!")
    document.body.style.backgroundColor = "black";
    document.body.style.color = "white";
    btnDark.style.color = "white";  
    btnWhite.style.color = "white";  
    btnDark.style.backgroundColor = "orange";  
    btnWhite.style.backgroundColor = "gray";
}


function pressYou() {
    alert("Ты хотел светлый режим!")
    document.body.style.backgroundColor = "bisque";
    document.body.style.color = "black";
    btnDark.style.color = "white";
    btnWhite.style.color = "black";  
    btnDark.style.backgroundColor = "black";  
    btnWhite.style.backgroundColor = "orange";
}

