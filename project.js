// Dark Mode

document.getElementById("darkBtn").addEventListener("click", function () {
    document.body.classList.toggle("dark");
});


// Search Function

function searchNotes() {

    let input = document.getElementById("searchInput").value.toLowerCase();

    let notes = document.querySelectorAll("#notes .note");

    notes.forEach(function(note){

        let text = note.innerText.toLowerCase();

        if(text.includes(input)){
            note.style.display = "flex";
        }
        else{
            note.style.display = "none";
        }

    });
}


// Section Switching

function showSection(sectionId){

    let sections = document.querySelectorAll(".section");

    sections.forEach(function(section){
        section.style.display = "none";
    });

    document.getElementById(sectionId).style.display = "block";
}