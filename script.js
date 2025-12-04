const inputText=document.getElementsByClassName("inputText")[0];
const listContainer=document.getElementsByClassName("listContainer")[0];

function addTask(){
    if(inputText.value.trim() === ''){
        alert("You must write something!");
    }else{
        let li=document.createElement("li");
        li.textContent=inputText.value;
        listContainer.appendChild(li);
        let span=document.createElement("span");
        span.innerHTML="\u00d7";
        li.appendChild(span);
       
    }
     saveData();
        inputText.value="";
}

listContainer.addEventListener("click",function(e){
    if(e.target.tagName==="LI"){
        e.target.classList.toggle("checked");
        saveData();
    }else if(e.target.tagName === 'SPAN'){
        e.target.parentElement.remove();
        saveData();
    }
}, false);

function saveData(){
    localStorage.setItem("data",listContainer.innerHTML);
}

function showTask(){
    listContainer.innerHTML=localStorage.getItem("data");

}
showTask();