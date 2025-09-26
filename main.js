

// Initial load
window.addEventListener("DOMContentLoaded", () => {
  data = loadNotes()
  afficherNotes(data)
  updateNoteCounts()
})



// data
let data = []



//take the data from the local__________Storage
function loadNotes() {
  let notes = localStorage.getItem("notes")
  return notes ? JSON.parse(notes) : []
}

//save data in the local storage
function saveNotes() {
  localStorage.setItem("notes", JSON.stringify(data))
}


let showFormBtn = document.querySelector("#showFormBtn")
let overlay = document.querySelector(".overlay")
let addNoteForm = document.querySelector(".form")

console.log(showFormBtn)

// show form
showFormBtn.addEventListener("click", () => {
  overlay.classList.add("showOverlay")
  addNoteForm.style.bottom = "0%"
})

// hide form

function hideForm() {
  overlay.classList.remove("showOverlay")
  addNoteForm.style.bottom = "-100%"
}

overlay.onclick = hideForm

function addNote(text) {
  if (!text.trim()) return false
  let newNote = {
    text: text,
    status: "pending",
    createDate: new Date().toISOString(),
  }
  data.push(newNote)
  saveNotes()
  updateNoteCounts()
  return true
}

let addNoteBtn = document.querySelector("#addNoteBtn")
let textarea = document.querySelector("textarea")

addNoteBtn.addEventListener("click", () => {
  let text = textarea.value
  let result = addNote(text)
  if (result) {
    hideForm()
    afficherNotes(data)
    saveNotes()
    updateNoteCounts()
    textarea.value = ""
  }
})

// Update note counts in buttons
function updateNoteCounts() {
  let allBtn = document.querySelector(".btn-gray span")
  let doneBtn = document.querySelector(".btn-green span")
  let pendingBtn = document.querySelector(".btn-yellow span")
  allBtn.textContent = data.length
  doneBtn.textContent = data.filter(n => n.status === "done").length
  pendingBtn.textContent = data.filter(n => n.status === "pending").length
}

let notesContainer = document.querySelector(".notes-container")
function afficherNotes(notes) {
  notesContainer.innerHTML = ""
  notes.forEach((note, idx) => {
    let noteDiv = document.createElement("div")
    noteDiv.className = `note ${note.status === "pending" ? "note-pending" : "note-done"}`
    let p = document.createElement("p")
    p.textContent = note.text
    let btn = document.createElement("button")
    btn.disabled = note.status === "done"
    let span = document.createElement("span")
    span.textContent = note.createDate
    noteDiv.append(p)
    noteDiv.append(btn)
    noteDiv.append(span)
    btn.onclick = function() {
      if (note.status === "pending") {
        data[idx].status = "done"
        saveNotes()
        afficherNotes(data)
      }
    }
    notesContainer.append(noteDiv)
  })
  updateNoteCounts()
}

//search functionality
let searchInput = document.querySelector(".search_input");

if (searchInput) {
  searchInput.addEventListener("input", function() {
    let regexValue = searchInput.value.trim()
    if (!regexValue) {
      afficherNotes(data)
    } else {
      // Create a  regex from the input
      let regex = new RegExp(regexValue, "i")
      let filtered = data.filter(note => regex.test(note.text))
      afficherNotes(filtered)
    }
  })
}
