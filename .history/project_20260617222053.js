function showSection(sectionId) {

    let sections = document.querySelectorAll(".box");

    sections.forEach(sec => {
        sec.style.display = "none";
    });

    document.getElementById(sectionId).style.display = "block";
}


// SEARCH FUNCTION
function searchNotes() {
    let input = document.getElementById("searchBox").value.toLowerCase();
    let notes = document.querySelectorAll("#notesList li");

    notes.forEach(note => {
        if (note.innerText.toLowerCase().includes(input)) {
            note.style.display = "block";
        } else {
            note.style.display = "none";
        }
    });
}


// DARK MODE
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}