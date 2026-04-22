let heading = document.getElementById("heading");
let input = document.getElementById("messageInput");
let paragraph = document.getElementById("paragraph");

let changeTextBtn = document.getElementById("changeText");
let changeColorBtn = document.getElementById("changeColor");
let changeSizeBtn = document.getElementById("changeSize");
let toggleParaBtn = document.getElementById("togglePara");
let resetBtn = document.getElementById("resetPage");



changeTextBtn.onclick = function(){
    heading.innerHTML = input.value;
}



changeColorBtn.addEventListener("click", function(){
    document.body.style.backgroundColor = "lightblue";
});



changeSizeBtn.addEventListener("mouseover", function(){
    paragraph.style.fontSize = "25px";
});



toggleParaBtn.onclick = function(){

    if(paragraph.style.display === "none"){
        paragraph.style.display = "block";
    }
    else{
        paragraph.style.display = "none";
    }

}



resetBtn.onclick = function(){
    location.reload();
}