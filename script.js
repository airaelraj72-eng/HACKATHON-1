const activities = [

{

name: "HTML Basics",

description: "Learn HTML structure",

completed: false

},

{

name: "CSS Styling",

description: "Practice CSS layout",

completed: false

},

{

name: "JavaScript Basics",

description: "Understand JS variables",

completed: false

},

{

name: "Build Web Page",

description: "Create a simple website",

completed: false

},

{

name: "Debug Code",

description: "Fix errors in program",

completed: false

},

{

name: "Project Submission",

description: "Submit assignment",

completed: false

}

];

const list = document.getElementById("activityList");

const progressText = document.getElementById("progressText");

function displayActivities(){

list.innerHTML="";

activities.forEach((activity,index)=>{

const li=document.createElement("li");

li.className="activity";

const text=document.createElement("span");

text.innerHTML="<b>"+activity.name+"</b> - "+activity.description;

if(activity.completed){

text.classList.add("completed");

}

const button=document.createElement("button");

button.textContent="Completed";

button.onclick=function(){

activities[index].completed=true;

displayActivities();

};

li.appendChild(text);

li.appendChild(button);

list.appendChild(li);

});

updateProgress();

}

function updateProgress(){

let completedCount=activities.filter(a=>a.completed).length;

progressText.textContent=completedCount+" out of "+activities.length+" activities completed";

}

displayActivities();