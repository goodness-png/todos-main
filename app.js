// // date
// let kun = document.querySelector("#kun");
// let oy = document.querySelector("#oy");
// let yil = document.querySelector("#yil");
// // time
// let soat = document.querySelector("#kun");
// let minut = document.querySelector("#minut");
// let sekund = document.querySelector("#sekund");
// // form
// let formCreate = document.querySelector("#form");
// let formEdit = document.querySelector("#change-form");
// // task lists
// let taskLists = document.querySelector(".tasks-list");
// // message
// let message = document.querySelector("#error-message");
// let todos = JSON.parse(localStorage.getItem("list"))
//   ? JSON.parse(localStorage.getItem("list"))
//   : [];
//   function setTodo(){
//     localStorage.setItem("list", JSON.stringify(todos))
//   }
//   function showTodos() {
//     console.log("men ishladim");
//     todos.foreach((item) => {
//      taskLists.innerHTML +=
//     });
//   }
//   if (todos.length) showTodos();
// formCreate.addEventListener("submit", (e) => {
//   e.preventDefault();
//   let textInput = formCreate["task"].value.trim();
//   console.log(textInput);
//   if (textInput) {

//   const soatNum = document.getElementById("soatNum");
// const minut = document.getElementById("minut");
// const sekund = document.getElementById("sekund");

// const kun = document.getElementById("kun");
// const oy = document.getElementById("oy");
// const yil = document.getElementById("yil");

// function getFullTime() {
//   const now = new Date();

//   let hour = now.getHours();
//   let minute = now.getMinutes();
//   let second = now.getSeconds();

//   hour = hour < 10 ? "0" + hour : hour;
//   minute = minute < 10 ? "0" + minute : minute;
//   second = second < 10 ? "0" + second : second;

//   soatNum.textContent = hour;
//   minut.textContent = minute;
//   sekund.textContent = second;

//   const months = [
//     "January",
//     "February",
//     "March",
//     "April",
//     "May",
//     "June",
//     "July",
//     "August",
//     "September",
//     "October",
//     "November",
//     "December",
//   ];

//   kun.textContent = now.getDate();
//   oy.textContent = months[now.getMonth()];
//   yil.textContent = now.getFullYear();
// }
// setTodo()
// setInterval(getFullTime, 1000);
// getFullTime();
//   } else {
//     message.textContent = "iltimos nimadr yoz";
//     setTimeout(() => (message.textContent = ""), 1000);
//   }
//   formCreate.reset();
// });
// date
// let kun = document.querySelector("#kun");
// let oy = document.querySelector("#oy");
// let yil = document.querySelector("#yil");

// function showTodos() {
//   console.log(lists);
// }
// // time
// let soat = document.querySelector("#kun");
// let minut = document.querySelector("#minut");
// let sekund = document.querySelector("#sekund");
// // form
// let formCreate = document.querySelector("#form");
// let formEdit = document.querySelector("#change-form");
// // task lists
// let taskLists = document.querySelector(".tasks-list");
// // message
// let message = document.querySelector("#error-message");

// // tekshirish

// let todos = JSON.parse(localStorage.getItem("item"))
//   ? JSON.parse(localStorage.getItem("list"))
//   : [];

// // set local storage

// function setTodo() {
//   localStorage.setItem("list", JSON.stringify(todos));
// }

// // showTodos

// function showTodos() {
//   taskLists.innerHTML = "";
//   todos.forEach((item, i) => {
//     taskLists.innerHTML += `<li ondblclick="completed(${i})" class="list ${item.completed == true ? "completed " : ""}">
//               <span id="tesk-text">${item.title}</span>

//               <span class="task-feture">
//                 <span id="task-time"> ${item.time} </span>
//                 <img src="./edit.svg" width="22" id="edit" alt="edit-icon" />
//                 <img
//                 onclick="handleDelete(${i})"
//                   src="./delete.svg"
//                   width="22"
//                   id="delete"
//                   alt="delete-icon"
//                 />
//               </span>
//             </li>`;
//   });
// }
// if (todos.lenght) showTodos();

// // delete function
// function handleDelete(id) {
//   let deletedTodo = todos.filter((item, i) => {
//     return id !== i;
//   });
//   todos = deletedTodo;
//   showTodos();
//   setTodo();
// }

// // completed
// function completed(id) {
//   let completedTodo = todos.map((item, i) => {
//     if (id === i) {
//       return { ...item, completed: item.completed == true ? false : true };
//     } else {
//       return item;
//     }
//   });
//   todos = completedTodo;
//   setTodo();
//   showTodos();
// }

// // time
// function getTime() {
//   let now = new Date();

//   let date = String(now.getDate()).padStart(2, "0");
//   let month = String(now.getMonth() + 1).padStart(2, "0");
//   let year = now.getFullYear();

//   let hour = String(now.getHours()).padStart(2, "0");
//   let minut = String(now.getMinutes()).padStart(2, "0");
//   let seconde = String(now.getSeconds()).padStart(2, "0");

//   return `${hour}:${minut}:${seconde}, ${date}.${month}.${year}`;
// }
// getTime();

// formCreate.addEventListener("submit", (e) => {
//   e.preventDefault();
//   let textInput = formCreate["task"].value.trim();

//   if (textInput) {
//     todos.push({
//       title: textInput,
//       time: getTime(),
//       completed: false,
//     });
//     setTodo();
//     showTodos();
//   } else {
//     message.textContent = "iltimos nimadir yoz";
//     setTimeout(() => (message.textContent = ""), 1000);
//   }

//   formCreate.reset();
// });
// let editIndex = null;
// function showTodos() {
//   lists.innerHTML = "";

//   todos.forEach((item, i) => {
//     lists.innerHTML += `
//       <li class="list">
//         <span>${item.text}</span>
//         <span>
//           ${item.time}
//           <img src="./edit.svg" width="22" onclick="handleEdit(${i})" />
//           <img src="./delete.svg" width="22" onclick="handleDelete(${i})" />
//         </span>
//       </li>
//     `;
//   });
// }
// function handleEdit(id) {
//   editIndex = id;

//   document.querySelector(".modal").classList.remove("hidden");

//   document.querySelector('[name="change-input"]').value = todos[id].text;
// }
// const changeForm = document.getElementById("change-form");

// changeForm.addEventListener("submit", (e) => {
//   e.preventDefault();

//   let newText = changeForm["change-input"].value.trim();

//   if (newText && editIndex !== null) {
//     todos[editIndex].text = newText;

//     setTodo();
//     showTodos();

//     document.querySelector(".modal").classList.add("hidden");
//     editIndex = null;
//   }
// });
// document.getElementById("close-modal").addEventListener("click", () => {
//   document.querySelector(".modal").classList.add("hidden");
// });

// let kun = document.querySelector("#kun");
// let oy = document.querySelector("#oy");
// let yil = document.querySelector("#yil");

// // time
// let soat = document.querySelector("#kun");
// let minut = document.querySelector("#minut");
// let sekund = document.querySelector("#sekund");

// // form
// let formCreate = document.querySelector("#form");
// let formEdit = document.querySelector("#change-form");

// // task lists
// let taskLists = document.querySelector(".tasks-list");

// // message
// let message = document.querySelector("#error-message");

// // localStorage dan olish
// let todos = JSON.parse(localStorage.getItem("list")) || [];

// // set local storage
// function setTodo() {
//   localStorage.setItem("list", JSON.stringify(todos));
// }

// // showTodos
// function showTodos() {
//   taskLists.innerHTML = "";

//   todos.forEach((item, i) => {
//     taskLists.innerHTML += `
//       <li ondblclick="completed(${i})" class="list ${item.completed ? "completed" : ""}">
//         <span id="tesk-text">${item.title}</span>

//         <span class="task-feture">
//           <span id="task-time">${item.time}</span>
//           <img src="./edit.svg" width="22" onclick="handleEdit(${i})" />
//           <img src="./delete.svg" width="22" onclick="handleDelete(${i})" />
//         </span>
//       </li>
//     `;
//   });
// }

// if (todos.length) showTodos();

// // delete function
// function handleDelete(id) {
//   todos = todos.filter((item, i) => id !== i);
//   showTodos();
//   setTodo();
// }

// // completed
// function completed(id) {
//   todos = todos.map((item, i) =>
//     id === i ? { ...item, completed: !item.completed } : item,
//   );

//   setTodo();
//   showTodos();
// }

// // time
// function getTime() {
//   let now = new Date();

//   let date = String(now.getDate()).padStart(2, "0");
//   let month = String(now.getMonth() + 1).padStart(2, "0");
//   let year = now.getFullYear();

//   let hour = String(now.getHours()).padStart(2, "0");
//   let minut = String(now.getMinutes()).padStart(2, "0");
//   let seconde = String(now.getSeconds()).padStart(2, "0");

//   return `${hour}:${minut}:${seconde}, ${date}.${month}.${year}`;
// }

// // create todo
// formCreate.addEventListener("submit", (e) => {
//   e.preventDefault();

//   let textInput = formCreate["task"].value.trim();

//   if (textInput) {
//     todos.push({
//       title: textInput,
//       time: getTime(),
//       completed: false,
//     });

//     setTodo();
//     showTodos();
//   } else {
//     message.textContent = "iltimos nimadir yoz";
//     setTimeout(() => (message.textContent = ""), 1000);
//   }

//   formCreate.reset();
// });

// // EDIT
// let editIndex = null;

// function handleEdit(id) {
//   editIndex = id;

//   document.querySelector(".modal").classList.remove("hidden");
//   document.querySelector('[name="change-input"]').value = todos[id].title;
// }

// formEdit.addEventListener("submit", (e) => {
//   e.preventDefault();

//   let newText = formEdit["change-input"].value.trim();

//   if (newText && editIndex !== null) {
//     todos[editIndex].title = newText;

//     setTodo();
//     showTodos();

//     document.querySelector(".modal").classList.add("hidden");
//     editIndex = null;
//   }
// });

// document.getElementById("close-modal").addEventListener("click", () => {
//   document.querySelector(".modal").classList.add("hidden");
// });
let kun = document.querySelector("#kun");
let oy = document.querySelector("#oy");
let yil = document.querySelector("#yil");

let soat = document.querySelector("#soat");
let minut = document.querySelector("#minut");
let sekund = document.querySelector("#sekund");

let formCreate = document.querySelector("#form");
let formEdit = document.querySelector("#change-form");

let taskLists = document.querySelector(".tasks-list");

let message = document.querySelector("#error-message");
let changeError = document.querySelector("#change-error");

let modal = document.querySelector(".modal");
let overlay = document.querySelector(".overlay");

let todos = JSON.parse(localStorage.getItem("list")) || [];

function setTodo() {
  localStorage.setItem("list", JSON.stringify(todos));
}

//////////////////////////////
// REAL TIME CLOCK
//////////////////////////////

function updateClock() {
  let now = new Date();

  kun.textContent = String(now.getDate()).padStart(2, "0");
  oy.textContent = String(now.getMonth() + 1).padStart(2, "0");
  yil.textContent = now.getFullYear();

  soat.textContent = String(now.getHours()).padStart(2, "0");
  minut.textContent = String(now.getMinutes()).padStart(2, "0");
  sekund.textContent = String(now.getSeconds()).padStart(2, "0");
}

setInterval(updateClock, 1000);
updateClock();

//////////////////////////////
// SHOW TODOS
//////////////////////////////

function showTodos() {
  taskLists.innerHTML = "";

  todos.forEach((item, i) => {
    let li = document.createElement("li");
    li.className = `list ${item.completed ? "completed" : ""}`;

    li.addEventListener("dblclick", () => completed(i));

    li.innerHTML = `
      <span>${item.title}</span>
      <span>
        <span>${item.time}</span>
        <img src="./edit.svg" width="22">
        <img src="./delete.svg" width="22">
      </span>
    `;

    li.querySelectorAll("img")[0].addEventListener("click", () =>
      handleEdit(i),
    );
    li.querySelectorAll("img")[1].addEventListener("click", () =>
      handleDelete(i),
    );

    taskLists.appendChild(li);
  });
}

if (todos.length) showTodos();

//////////////////////////////
// DELETE
//////////////////////////////

function handleDelete(id) {
  todos = todos.filter((_, i) => i !== id);
  setTodo();
  showTodos();
}

//////////////////////////////
// COMPLETED
//////////////////////////////

function completed(id) {
  todos = todos.map((item, i) =>
    i === id ? { ...item, completed: !item.completed } : item,
  );
  setTodo();
  showTodos();
}

//////////////////////////////
// GET TIME
//////////////////////////////

function getTime() {
  let now = new Date();

  let date = String(now.getDate()).padStart(2, "0");
  let month = String(now.getMonth() + 1).padStart(2, "0");
  let year = now.getFullYear();

  let hour = String(now.getHours()).padStart(2, "0");
  let minute = String(now.getMinutes()).padStart(2, "0");
  let second = String(now.getSeconds()).padStart(2, "0");

  return `${hour}:${minute}:${second}, ${date}.${month}.${year}`;
}

//////////////////////////////
// CREATE
//////////////////////////////

formCreate.addEventListener("submit", (e) => {
  e.preventDefault();

  let textInput = formCreate["task"].value.trim();

  if (!textInput) {
    message.textContent = "iltimos task yozing";
    setTimeout(() => (message.textContent = ""), 1000);
    return;
  }

  todos.push({
    title: textInput,
    time: getTime(),
    completed: false,
  });

  setTodo();
  showTodos();
  formCreate.reset();
});

//////////////////////////////
// EDIT
//////////////////////////////

let editIndex = null;

function handleEdit(id) {
  editIndex = id;

  modal.classList.remove("hidden");
  overlay.classList.remove("hidden");

  formEdit["change-input"].value = todos[id].title;
}

formEdit.addEventListener("submit", (e) => {
  e.preventDefault();

  let newText = formEdit["change-input"].value.trim();

  if (!newText) {
    changeError.textContent = "nimadir yozing";
    setTimeout(() => (changeError.textContent = ""), 1000);
    return;
  }

  if (editIndex !== null) {
    todos[editIndex].title = newText;
    setTodo();
    showTodos();

    closeModal();
  }
});

//////////////////////////////
// CLOSE MODAL
//////////////////////////////

function closeModal() {
  modal.classList.add("hidden");
  overlay.classList.add("hidden");
  editIndex = null;
}

document.getElementById("close-modal").addEventListener("click", closeModal);
overlay.addEventListener("click", closeModal);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal();
  }
});
