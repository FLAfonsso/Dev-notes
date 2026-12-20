// Seleção de Elementos
const notesContainer = document.querySelector("#notes-container");
const noteInput = document.querySelector("#note-content");
const addNoteBtn = document.querySelector(".add-note");
const searchInput = document.querySelector("#search-input");
const exportBtn = document.querySelector("#export-notes");

// Funções
function showNotes() {
  cleanNotes();

  getNotes().forEach((note) => {
    const noteElement = createNote(note.id, note.content, note.fixed);
    notesContainer.appendChild(noteElement);
  });
}

function cleanNotes() {
  notesContainer.replaceChildren();
}

function addNote() {
  if (noteInput.value.trim() === "") return;

  const notes = getNotes();

  const noteObject = {
    id: generateId(),
    content: noteInput.value,
    fixed: false,
  };

  const noteElement = createNote(
    noteObject.id,
    noteObject.content,
    noteObject.fixed,
  );

  notesContainer.appendChild(noteElement);

  notes.push(noteObject);
  saveNotes(notes);

  noteInput.value = "";
}

function generateId() {
  return Date.now() + Math.floor(Math.random() * 1000);
}

function createNote(id, content, fixed) {
  const element = document.createElement("div");
  element.classList.add("note");

  const textarea = document.createElement("textarea");
  textarea.value = content;
  textarea.placeholder = "Adicione algum texto...";
  element.appendChild(textarea);

  const pinIcon = document.createElement("i");
  pinIcon.classList.add("bi", "bi-pin");
  element.appendChild(pinIcon);

  const deleteIcon = document.createElement("i");
  deleteIcon.classList.add("bi", "bi-x-lg");
  element.appendChild(deleteIcon);

  const duplicateIcon = document.createElement("i");
  duplicateIcon.classList.add("bi", "bi-file-earmark-plus");
  element.appendChild(duplicateIcon);

  if (fixed) {
    element.classList.add("fixed");
  }

  // Eventos do elemento
  textarea.addEventListener("keyup", (e) => {
    updateNote(id, e.target.value);
  });

  pinIcon.addEventListener("click", () => {
    toggleFixNote(id);
  });

  deleteIcon.addEventListener("click", () => {
    deleteNote(id, element);
  });

  duplicateIcon.addEventListener("click", () => {
    copyNote(id);
  });

  return element;
}

function toggleFixNote(id) {
  const notes = getNotes();
  const targetNote = notes.find((note) => note.id === id);

  targetNote.fixed = !targetNote.fixed;

  saveNotes(notes);
  showNotes();
}

function deleteNote(id, element) {
  const notes = getNotes().filter((note) => note.id !== id);

  saveNotes(notes);
  notesContainer.removeChild(element);
}

function copyNote(id) {
  const notes = getNotes();
  const targetNote = notes.find((note) => note.id === id);

  const noteObject = {
    id: generateId(),
    content: targetNote.content,
    fixed: false,
  };

  const noteElement = createNote(
    noteObject.id,
    noteObject.content,
    noteObject.fixed,
  );

  notesContainer.appendChild(noteElement);

  notes.push(noteObject);
  saveNotes(notes);
}

function updateNote(id, newContent) {
  const notes = getNotes();
  const targetNote = notes.find((note) => note.id === id);

  targetNote.content = newContent;

  saveNotes(notes);
}

function searchNotes(search) {
  const term = search.toLowerCase();

  const searchResults = getNotes().filter((note) =>
    note.content.toLowerCase().includes(term),
  );

  cleanNotes();

  searchResults.forEach((note) => {
    const noteElement = createNote(note.id, note.content, note.fixed);
    notesContainer.appendChild(noteElement);
  });
}

function exportData() {
  const notes = getNotes();

  const csvString = [
    ["ID", "Conteúdo", "Fixado?"],
    ...notes.map((note) => [
      note.id,
      `"${note.content.replace(/"/g, '""')}"`,
      note.fixed,
    ]),
  ]
    .map((row) => row.join(","))
    .join("\n");

  const element = document.createElement("a");

  element.href = "data:text/csv;charset=utf-8," + encodeURIComponent(csvString);
  element.download = "notes.csv";

  element.click();
}

// Local Storage
function getNotes() {
  const notes = JSON.parse(localStorage.getItem("notes") || "[]");

  return notes.sort((a, b) => b.fixed - a.fixed);
}

function saveNotes(notes) {
  localStorage.setItem("notes", JSON.stringify(notes));
}

// Eventos
addNoteBtn.addEventListener("click", () => addNote());

searchInput.addEventListener("keyup", (e) => {
  searchNotes(e.target.value);
});

noteInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addNote();
  }
});

exportBtn.addEventListener("click", () => {
  exportData();
});

// Inicialização
showNotes();