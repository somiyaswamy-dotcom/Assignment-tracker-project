

// let btn = document.getElementById("addBtn");
//  let form =document.getElementById("assignmentForm");

// btn.addEventListener("click",function(){
//     if(form.style.display==="none"){
//         form.style.display="block";
//     }
//     else{
//         form.style.display="none";
//     }
// })


//     let title = document.getElementById("title");
//     let subject = document.getElementById("subject");
//     let deadline = document.getElementById("deadline");



// let taskForm = document.getElementById("taskForm");
// // let title =document.getElementById("title");
// // let subject =document.getElementById("subject");
// // let deadline=document.getElementById("deadline")
// //;



// let assignmentList= document.getElementById("assignmentList");

// let assignments=[];


// taskForm.addEventListener("submit",function(event){
//     event.preventDefault();
//  let title =document.getElementById("title");
// let subject =document.getElementById("subject");
// let deadline=document.getElementById("deadline");


//     let assignment ={
//      assignmentTitle :title.value,
//      assignmentSubject : subject.value,
//      assignmentDeadline : deadline.value
//     };

//     assignments.push(assignment);
//     alert("Assignment added successfully!");

//     function displayAssignments(){
   
//     assignmentList.innerHTML ="";

//     assignments.forEach((assignment,index)=>{

//         assignmentList.innerHTML+=`<div class ="assignment-card>
        
//         <h3>${index.assignmentTitle}</h3>
        
//         <p>${index.assignmentSubject}</p>
        
//         <p>${index.assignmentDeadline}</p>

//         <button onclick="deleteAssignment(${index})">
//         Delete
//         </button>

//         <button onclick="completeAssignmnet(${index})">
//         Mark Completed
//         </button>
        
//         </div>
//         `;
// });
// }

// function completeAssignmnet(index){
//     assignments[index].completed=true;
//     displayAssignments();
// }


// function deleteAssignment(index){
//     assignments.splice(index,1);
//       displayAssignments();
// }

// taskForm.reset();
// console.log(assignments);



const form = document.getElementById("taskForm");
const addBtn = document.getElementById("addBtn");
const formSection = document.getElementById("assignmentForm");
const list = document.getElementById("assignmentList");
const totalCount = document.getElementById("totalCount");
const pendingCount = document.getElementById("pendingCount");
const completedCount = document.getElementById("completedCount");

let assignments = [];

// "+ Add Assignment" button se form show/hide
addBtn.addEventListener("click", () => {
  formSection.classList.toggle("hidden");
});

// Form submit hone par assignment add karo
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const assignment = {
    id: Date.now(),
    title: document.getElementById("title").value,
    subject: document.getElementById("subject").value,
    deadline: document.getElementById("deadline").value,
    completed: false,
  };

  assignments.push(assignment);
  form.reset();
  render();
});

// Complete / Pending toggle
function toggleDone(id) {
  const a = assignments.find((item) => item.id === id);
  a.completed = !a.completed;
  render();
}

// Delete
function deleteAssignment(id) {
  assignments = assignments.filter((item) => item.id !== id);
  render();
}

// Screen par list dikhao
function render() {
  list.innerHTML = "";

  assignments.forEach((a) => {
    const div = document.createElement("div");
    div.className = "assignment-item";
    div.innerHTML = `
      <h3 style="${a.completed ? "text-decoration: line-through" : ""}">${a.title}</h3>
      <p>Subject: ${a.subject}</p>
      <p>Deadline: ${a.deadline}</p>
      <button onclick="toggleDone(${a.id})">
        ${a.completed ? "Mark Pending" : "Mark Done"}
      </button>
      <button onclick="deleteAssignment(${a.id})">Delete</button>
    `;
    list.appendChild(div);
  });

  // Stats update
  const done = assignments.filter((a) => a.completed).length;
  totalCount.textContent = assignments.length;
  completedCount.textContent = done;
  pendingCount.textContent = assignments.length - done;
}

render();








