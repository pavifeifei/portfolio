window.onload = function () {

    alert("Welcome to My Portfolio!");

}
let today = new Date();

document.getElementById("date").innerHTML = today.toDateString();
document.querySelector(".btn").addEventListener("click",function(){

    alert("Resume Download Started!");

});
document.querySelector("footer p").innerHTML =
new Date().getFullYear() + " Pavithra Sivalingam";
let boxes=document.querySelectorAll(".box");

boxes.forEach(function(box){

    box.addEventListener("click",function(){

        alert(this.innerText);

    });

});
document.getElementById("topBtn").onclick=function(){

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

}
let hour=new Date().getHours();

if(hour<12){

    alert("Good Morning!");

}

else if(hour<18){

    alert("Good Afternoon!");

}

else{

    alert("Good Evening!");

}
document.querySelector(".hero-image img").onclick=function(){

    alert("Hello! I'm Pavithra");

}
let project=document.querySelectorAll(".project");

project.forEach(function(card){

    card.onclick=function(){

        alert("Project: "+this.querySelector("h3").innerText);

    }

});
let photo=document.querySelector(".hero-image img");

photo.onclick=function(){

    photo.src="images/profile2.jpg";

}
document.body.style.background="#0d0d0d";