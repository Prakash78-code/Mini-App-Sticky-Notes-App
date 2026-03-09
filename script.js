const addBtn = document.getElementById("addBtn")
const noteInput = document.getElementById("noteInput")
const notesContainer = document.getElementById("notesContainer")
const colorSelect = document.getElementById("color")
const searchInput = document.getElementById("search")
const darkBtn = document.getElementById("darkBtn")
let notes = JSON.parse(localStorage.getItem("notes")) || []
function saveNotes(){
localStorage.setItem("notes", JSON.stringify(notes))
}
function displayNotes(filter=""){
notesContainer.innerHTML=""
notes
.filter(n => n.text.toLowerCase().includes(filter.toLowerCase()))
.forEach((note,index)=>{
const div=document.createElement("div")
div.className="note"
div.style.background=note.color
div.draggable=true
div.innerHTML=`
<p contenteditable="true"
oninput="editNote(${index},this.innerText)">
${note.text}
</p>
<div class="date">${note.date}</div>
<button class="delete"
onclick="deleteNote(${index})">
Delete
</button>
`
notesContainer.appendChild(div)
})
}
function addNote(){
const text=noteInput.value.trim()
if(text==="") return
const note={
text:text,
color:colorSelect.value,
date:new Date().toLocaleString()
}
notes.push(note)
noteInput.value=""
saveNotes()
displayNotes()
}
function deleteNote(i){
notes.splice(i,1)
saveNotes()
displayNotes()
}
function editNote(i,text){
notes[i].text=text
saveNotes()
}
searchInput.addEventListener("input",(e)=>{
displayNotes(e.target.value)
})
addBtn.addEventListener("click",addNote)
if(localStorage.getItem("theme")==="dark"){
document.body.classList.add("dark")
}
darkBtn.onclick=()=>{
document.body.classList.toggle("dark")
if(document.body.classList.contains("dark")){
localStorage.setItem("theme","dark")
}
else{
localStorage.setItem("theme","light")
}
}
displayNotes()