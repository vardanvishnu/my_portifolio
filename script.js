let clock = document.getElementById("clock")
let btn=document.getElementById("themeBtn");
let contactForm=document.getElementById("contactForm")

function showTime(){
    let now = new Date();

    let hours=now.getHours();
    let minutes=now.getMinutes();
    let seconds=now.getSeconds();

    let period= "AM";
    if(hours>=12){
        period="PM";
    }
    if(hours>12){
        hours=hours-12;
        
    }

    clock.innerHTML=
    hours + ":" +
    minutes + ":" +
    seconds + " " +
    period;
}

showTime();
setInterval(showTime,1000);

btn.addEventListener("click",()=>{
    document.body.classList.toggle("light");

    if(document.body.classList.contains("light")){

        btn.innerHTML = "🌙 Dark Mode"
        btn.style.color = "grey";

    }
    else{

        btn.innerHTML = "☀️ Light Mode";


        btn.style.color = "white";
    }

});

let name=document.getElementById("name");
let email=document.getElementById("email");
let message=document.getElementById("message");
let submit=document.getElementById("submit");

submit.addEventListener("click",()=>{
    event.preventDefault();
    if(name.value.trim()===""){
        alert('enter name please');
    }
    if(email.value.trim()===""){
        alert('enter your Email');
       
    }
    else if(!email.value.endsWith("@gmail.com")){
    alert("Email must end with @gmail.com");
    }
    
    

    else if(message.value === "") {
        alert("Enter your message");

    }
    else {
        alert('message Send Succcessfully...')

    }
    name.value="";
    email.value="";
    message.value="";
});

let topBtn = document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 300){

        topBtn.style.display = "block";

    }
    else{

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click",()=>{

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

