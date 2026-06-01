const inputTask = document.querySelector(".input-task");
const btn = document.querySelector(".btn");
const ulList = document.getElementById("task-list");
const DEL =document.querySelector(".del");

//اضافة العنصر
function addTask(){
let taskValue = inputTask.value;

if(!taskValue){
    alert("You Must Add a Value");
}else{
    let li = document.createElement("li");
    let span = document.createElement("span");

    li.innerHTML = taskValue;
    ulList.appendChild(li);

    span.innerHTML= "&times;";
    li.appendChild(span);
    setTask();
    checkList();
}
inputTask.value = "";
};
//اضافة العلامة
ulList.addEventListener("click" , function(e){
    if(e.target.tagName === 'LI'){
        e.target.classList.toggle("checked")
         setTask();
    }else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
         setTask();
         checkList();
    }
})

//عند الضغط علي انتر يضيف العنصر
inputTask.addEventListener("keydown" ,function(e){
    if(e.key === "Enter"){
        addTask();
    }
});
btn.addEventListener("click",addTask) ;
// حفظ البيانات
function setTask(){
    localStorage.setItem("lists", ulList.innerHTML)
}
function loadTasks(){
    ulList.innerHTML=localStorage.getItem("lists")
}
loadTasks();

// لما ادوس علي الزر يحذف من الشاشة ولوكل ستورتج

DEL.addEventListener("click" ,function(e){
    localStorage.clear();
    ulList.innerHTML = '';
})

//ظهور واخفاء زر حذف الكل
function checkList(){
    if(ulList.children.length > 0){
        DEL.style.display = "block"
    }else {
        DEL.style.display = "none"
    }
}
checkList();
