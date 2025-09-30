async function loadTutors() {
const res = await fetch("data/tutors.json");
const tutors = await res.json();

const list = document.getElementById("tutorList");
list.innerHTML = "";

tutors.forEach(tutor => {
const card = document.createElement("div");
card.className = "card";
card.innerHTML = `
<img src="${tutor.photo}" alt="${tutor.name}" style="width:100px;height:100px;border-radius:50%;object-fit:cover;">
<h4>${tutor.name}</h4>
<p><strong>Subjects:</strong> ${tutor.subjects}</p>
<p><strong>Languages:</strong> ${tutor.languages}</p>
<p><strong>Rates:</strong> ${tutor.rate30} CFA / 30 mins — ${tutor.rate60} CFA / 1 hr</p>
<button class="btn" onclick="startChat('${tutor.name}')">💬 Chat</button>
<button class="btn" onclick="startLesson('${tutor.name}')">📹 Start Lesson</button>
`;
list.appendChild(card);
});
}

function startChat(tutorName) {
openModal("chatBox");
document.getElementById("chatTitle").innerText = "Chat with " + tutorName;
}

document.addEventListener("DOMContentLoaded", loadTutors);
