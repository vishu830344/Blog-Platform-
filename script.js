const publish=document.getElementById("publish");
const blogs=document.getElementById("blogs");

let data=JSON.parse(localStorage.getItem("blogs"))||[];

render();

publish.onclick=()=>{

let title=document.getElementById("title").value;

let content=document.getElementById("content").value;

let category=document.getElementById("category").value;

if(title==""||content=="") return;

data.unshift({

title,

content,

category,

likes:0

});

localStorage.setItem("blogs",JSON.stringify(data));

document.getElementById("title").value="";
document.getElementById("content").value="";

render();

};

function render(){

blogs.innerHTML="";

let keyword=document.getElementById("search").value.toLowerCase();

data.filter(x=>x.title.toLowerCase().includes(keyword)||x.content.toLowerCase().includes(keyword))

.forEach((blog,index)=>{

blogs.innerHTML+=`

<div class="card">

<div class="category">${blog.category}</div>

<h2>${blog.title}</h2>

<p>

${blog.content.length>150?

blog.content.substring(0,150)+"..." :

blog.content}

</p>

<div class="actions">

<button class="like" onclick="like(${index})">

❤️ ${blog.likes}

</button>

<button class="read" onclick="readMore(${index})">

Read

</button>

<button class="delete" onclick="removeBlog(${index})">

Delete

</button>

</div>

</div>

`;

});

}

function like(i){

data[i].likes++;

save();

}

function removeBlog(i){

data.splice(i,1);

save();

}

function save(){

localStorage.setItem("blogs",JSON.stringify(data));

render();

}

function readMore(i){

alert(data[i].content);

}

document.getElementById("search").addEventListener("input",render);

document.getElementById("themeBtn").onclick=()=>{

document.body.classList.toggle("light");

}