const red=document.getElementById("box-1")
red.addEventListener("click",()=>{
    red.style.backgroundColor="red"
     red.style.color="white"
})
const blue=document.getElementById("box-2")
blue.addEventListener("click",()=>{
    blue.style.backgroundColor="blue"
     blue.style.color="white"
})
const green=document.getElementById("box-3")
green.addEventListener("click",()=>{
    green.style.backgroundColor="green"
    green.style.color="white"
})
const yellow=document.getElementById("box-4")
yellow.addEventListener("click",()=>{
    yellow.style.backgroundColor="yellow"
    
})

document.getElementById("form").addEventListener("submit", function(event) {
    event.preventDefault(); // stop form refresh

    let name = document.getElementById("name").value.trim();
    let heading = document.getElementById("head");

    if (name) {
        heading.textContent = `Hello, ${name}! `;
    } else {
        heading.textContent = "Hello!";
    }
});