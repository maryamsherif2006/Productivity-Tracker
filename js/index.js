$(document).ready(function(){
    $('.single-item').slick({
        slidesToShow: 1, 
        autoplay: false,  
        dots: true,      
        arrows: true,
        prevArrow: $('.custom-prev'), // Link custom previous button
        nextArrow: $('.custom-next')  // Link custom next button   // Show navigation arrows
    });
});
new WOW().init();

// -----------the counter------------

let timer = null;
let min = $('.min');
let sec = $('.sec');
let allSec = 0;
let start = $('#start-bt');
let isRunning = false;
let NOS = $('#NOS');
let sCounter = 0;
let setting = $('.setting-btn');
let confirm = $('.con-bt');
let close = $('.close-bt');
let editContainer = $('.edit-container');
let editWin = $('.edit-w');
const btAudio = new Audio('../style/Audio/startbt.mp3')

const SAVED_COUNT_KEY = "pomodoroStudySessions";

if (localStorage.getItem(SAVED_COUNT_KEY)) {
    sCounter = parseInt(localStorage.getItem(SAVED_COUNT_KEY), 10);
}

NOS.text(`#${sCounter} study session`);
$(".s-counter").text(sCounter);

setTime();

function getUserMinutes(){
  let val = $('.user-min').val();
  if(val > 99){
    alert("you can not add a number more then 99");
    val = 25;
  }else{
    var user = parseInt(val);
  }
  return isNaN(user) || user < 1 ? 25 : user;

}

$(start).on("click", () => {
    if (!isRunning) {
        if (allSec === 0) {
            setTime();
            updateDis();
        }

        timer = setInterval(() => {
            if (allSec <= 0) {
                clearInterval(timer);
                alert("Time Out ! 🎉");

                sCounter++;
                localStorage.setItem(SAVED_COUNT_KEY, sCounter);
9
                NOS.text(`#${sCounter} study session`);
                $(".s-counter").text(sCounter);

                return;
            }
            allSec--;
            updateDis();
        }, 1000);

        isRunning = true;
        start.text('Pause');
        btAudio.currentTime = 0;
        btAudio.play();
    } else {
        clearInterval(timer);
        timer = null;
        isRunning = false;
        start.text('Start');
        btAudio.currentTime = 0;
        btAudio.play();
    }
});

function setTime(){
   let userMin = getUserMinutes();
   min.text(userMin);
   allSec = userMin*60;
   updateDis();
   
}

function updateDis(){
    let minTimes = Math.floor(allSec/60);
    let seconds = allSec % 60;
    min.text(minTimes < 10 ? '0' + minTimes : minTimes);
    sec.text(seconds < 10 ? '0' + seconds : seconds);
}

$(close).on("click",()=>{
  $(editContainer).addClass('d-none');
  $(editWin).addClass('d-none');
  $('.user-min').addClass('d-none');
  const input = $('.user-min');
  if(input) input.blur();
})

$(confirm).on("click",()=>{
  $(editContainer).addClass('d-none');
  $(editWin).addClass('d-none');
  $('.user-min').addClass('d-none');
  setTime();
})

$(setting).on("click",()=>{
  $(editContainer).removeClass('d-none');
  $(editWin).removeClass('d-none');
  $('.user-min').removeClass('d-none');
})

$(document).on('keydown', function(e) {
    if (e.key === 'Escape') {
        $('.edit-container, .edit-w, .user-min').addClass('d-none');
        $('.user-min').val('');
    }
});



// -----------the task tracker------------.

 let container = [];
 let container2 = [];
let all = $('.all-bt');
let toDo = $('.tasks-bt');
let completed = $('.completed-bt');
let Add = $('.add-task-bt');
let taskName = $('#Add');
let edit = $('.li-e');
let deleteTask = $('.li-d');
const taskAudio = new Audio('../style/Audio/taskAudio.mp3');
const delAudio = new Audio('../style/Audio/del1.mp3');
let editName = $('#tas');
let tCounter = 0;
let cCounter = 0;
$('.t-counter').text(tCounter);
$('.c-counter').text(cCounter);




 
 $(edit).on("click",()=>{
  $('.edit-task-container').removeClass('d-none');
  $('.edit-task-w').removeClass('d-none');
  $('.user-new-task').removeClass('d-none');
})

$('.edit-task-cm').on("click",()=>{
  $('.edit-task-container').addClass('d-none');
  $('.edit-task-w').addClass('d-none');
  $('.user-new-task').addClass('d-none');
  const input = $('.user-new-task');
  if(input) input.blur();
})




$(document).on("click", ".act-task",function(){
    let taskIndex = $(this).data('index');
    let completedTask = container.splice(taskIndex, 1)[0];
        container2.push(completedTask);
        taskAudio.currentTime = 0; 
        taskAudio.play();
        tCounter--;
        cCounter++;
        $('.t-counter').text(tCounter);
        $('.c-counter').text(cCounter);
        
        localStorage.setItem("activeTasks", JSON.stringify(container));
        localStorage.setItem("completedTasks", JSON.stringify(container2));
        
        disTask();
        displayCompletedTasks();
})

$(document).on("click", ".ri-act",function(){
    let taskIndex = $(this).data('index');
    console.log(taskIndex);
    let completedTask = container.splice(taskIndex, 1)[0];
        container2.push(completedTask);
        taskAudio.currentTime = 0; 
        taskAudio.play();
        tCounter--;
        cCounter++;
        $('.t-counter').text(tCounter);
        $('.c-counter').text(cCounter);
        localStorage.setItem("activeTasks", JSON.stringify(container));
        localStorage.setItem("completedTasks", JSON.stringify(container2));
        
        disTask();
        displayCompletedTasks();
})

$(document).on("click", ".comp-task",function(){
     let taskIndex = $(this).data('index');
    console.log(taskIndex);
    let taskBack = container2.splice(taskIndex, 1)[0];
        container.push(taskBack);
        tCounter++;
        cCounter--;
        $('.t-counter').text(tCounter);
        $('.c-counter').text(cCounter);
        
        localStorage.setItem("activeTasks", JSON.stringify(container));
        localStorage.setItem("completedTasks", JSON.stringify(container2));
        
        disTask();
        displayCompletedTasks();
})

$(document).on("click", ".ri-comp",function(){
     let taskIndex = $(this).data('index');
    console.log(taskIndex);
    let taskBack = container2.splice(taskIndex, 1)[0];
        container.push(taskBack);
        tCounter++;
        cCounter--;
        $('.t-counter').text(tCounter);
        $('.c-counter').text(cCounter);
        localStorage.setItem("activeTasks", JSON.stringify(container));
        localStorage.setItem("completedTasks", JSON.stringify(container2));
        
        disTask();
        displayCompletedTasks();
})

function deltask1(taskIndex){
    container.splice(taskIndex,1);
     delAudio.currentTime = 0; 
     delAudio.play();
     tCounter--;
     $('.t-counter').text(tCounter);
    localStorage.setItem("activeTasks",JSON.stringify(container));
    disTask();
}

function deltask2(taskIndex){
    container2.splice(taskIndex,1);
     delAudio.currentTime = 0; 
     delAudio.play();
     cCounter--;
     $('.c-counter').text(cCounter);
    localStorage.setItem("completedTasks",JSON.stringify(container2)); 
    displayCompletedTasks(); 
}

$(toDo).on("click",()=>{
  $('.cur-tasks').removeClass('d-none');
  $('.completed-tasks').addClass('d-none');

})
$(all).on("click",()=>{
  $('.completed-tasks').removeClass('d-none');
  $('.cur-tasks').removeClass('d-none');
})
$(completed).on("click",()=>{
  $('.cur-tasks').addClass('d-none');
  $('.completed-tasks').removeClass('d-none');
})

// localStorage.removeItem("container");

if(localStorage.getItem("activeTasks")){ 
  container = JSON.parse(localStorage.getItem("activeTasks"));
  tCounter = container.length;
  $('.t-counter').text(tCounter);
  $('.c-counter').text(cCounter);
    disTask();
}

if(localStorage.getItem("completedTasks")) {
    container2 = JSON.parse(localStorage.getItem("completedTasks")); 
    cCounter = container2.length;
    $('.t-counter').text(tCounter);
    $('.c-counter').text(cCounter);
    displayCompletedTasks();
}

taskName.on('keypress', function(e) {
  if (e.which === 13) { // Enter key
    addTask();
  }
});


function addTask(){
    let task = {
      name : taskName.val(),
    };
    container.push(task);
    tCounter++;
    $('.t-counter').text(tCounter);
    localStorage.setItem("activeTasks",JSON.stringify(container));
    disTask();
}

$('.Addc').on('click',()=>{
  addTask();
})

 function disTask(){
    let allTasks = ``;
    for(var i = 0;i<container.length;i++){
      allTasks +=`
          <div class="task d-flex justify-content-around " >
           <div class="right d-flex">
              <i class="fa-regular fa-square mt-1 me-2 task  ri-act" data-index="${i}"
              style="color: #ffffff;"></i>
              <p class="text-white web-text task-name act-task" data-index="${i}" >${container[i].name}</p>
            </div>
            <div class="left d-flex">
              <i class="fa-solid fa-pen-to-square fa-fade-hover li li-e" onclick="editTask1(${i})" style="color: #ffffff;"></i>
              <i class="fa-solid fa-trash fa-fade-hover li li-e" onclick="deltask1(${i})"    style="color: #ffffff;"></i>
            </div>
          </div>
      `;
    }
    $('.cur-tasks').html(allTasks);
 }


 function displayCompletedTasks() {
    let compHtml = ``;

        for(let i = 0; i < container2.length; i++) {
            compHtml += ` 
             <div class="completed-task d-flex bg-black opacity-25 p-1 rounded-1 justify-content-around">
                <div class="right d-flex">
                     <i class="fa-regular fa-square-check mt-1 me-2 task ri-comp" data-index="${i}"
                     style="color: #ffffff;"></i>
                      <p class="text-white web-text text-decoration-line-through task-name comp-task" data-index="${i}">${container2[i].name}</p>
                </div>
                <div class="left d-flex">
                      <i class="fa-solid fa-pen-to-square fa-fade-hover li li-e" style="color: #ffffff;"  onclick="editTask2(${i})" ></i>
                      <i class="fa-solid fa-trash fa-fade-hover li li-d" style="color: #ffffff;" onclick="deltask2(${i})"></i>
                </div>
                        
              </div>

            `;
        
    }
    
    $('.completed-tasks').html(compHtml);
}

function editTask1(taskIndex){
  $('.edit-task-container').removeClass('d-none');
  
  $('.edit-con-bt').off('click');

   $('.edit-con-bt').on("click",()=>{
   $('.edit-task-container').addClass('d-none');

   
     let newName = editName.val();
     console.log(newName)
     container[taskIndex].name = newName;
     localStorage.setItem("activeTasks",JSON.stringify(container));
    disTask();
    $('.user-new-task').val('');
   })
  
   
}


function editTask2(taskIndex){

  $('.edit-task-container').removeClass('d-none');
  
  $('.edit-con-bt').off('click');

  $('.edit-con-bt').on("click",()=>{
  $('.edit-task-container').addClass('d-none');
    let newName = editName.val();
    console.log(newName)
    container2[taskIndex].name = newName;
    localStorage.setItem("completedTasks",JSON.stringify(container2));
    displayCompletedTasks();
    
  })
   
}


// $(document).on('keydown', function(e) {

//     if (e.key === 'Escape' && (
//         $('.edit-container').is(':visible')
//     )) {
      
//         $('.edit-container, .edit-w, .user-min').addClass('d-none');
//         // $('.edit-task-container, .edit-task-w, .user-new-task').addClass('d-none');

        
//         $('.user-min').val('');

        
//         e.stopPropagation();
//         e.preventDefault();

      
//         // if (document.activeElement) {
//         //     document.activeElement.blur();
//         // }
//     }
// });













// function updatePro(curindex){
//     var product = {
//         name :proName.value,
//         price:proPrice.value,
//         Category:proCategory.value,
//         desc :proDesc.value,
//     };
//     container[curIndex] = product;
//     localStorage.setItem("container",JSON.stringify(container));
//     dipros();
//     btn.innerHTML = "Add Product";
// }


