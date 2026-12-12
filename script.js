console.log("Hello User!!!")

const Greeting = document.getElementById("greeting");
const GreetingBtn = document.getElementById("greetingbtn");

GreetingBtn.addEventListener("click",(event) =>{
    userName = document.getElementById("name").value;
    Greeting.innerText = "Hello, "+ userName
})


redBox = document.getElementById("red");
blueBox = document.getElementById("blue");
greenBox = document.getElementById("green");
yellowBox = document.getElementById("yellow");

redBox.addEventListener("click",()=>{
    console.log('Click')
    redBox.style.backgroundColor = "red";
})

blueBox.addEventListener("click",()=>{
    console.log('Click')
    blueBox.style.backgroundColor = "blue";
})

greenBox.addEventListener("click",()=>{
    console.log('Click')
    greenBox.style.backgroundColor = "green";
})

yellowBox.addEventListener("click",()=>{
    console.log('Click')
    yellowBox.style.backgroundColor = "yellow";
})
