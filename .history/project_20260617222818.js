// Dark Mode

document.getElementById("darkBtn").addEventListener("click", function() {
    document.body.classList.toggle("dark");
});


// Search Notes

function searchNotes() {

    let input = document.getElementById("searchInput").value.toLowerCase();

    let notes = document.getElementsByClassName("note-item");

    for(let i = 0; i < notes.length; i++) {

        let text = notes[i].innerText.toLowerCase();

        if(text.includes(input)) {
            notes[i].style.display = "block";
        } else {
            notes[i].style.display = "none";
        }
    }
}


// Section Change

function showSection(sectionId){

    let sections = document.getElementsByClassName("section");

    for(let i=0;i<sections.length;i++){
        sections[i].style.display="none";
    }

    document.getElementById(sectionId).style.display="block";
}