const btn=document.getElementById("myButton")
const para=document.getElementById("text")
const h1=document.getElementById("heading")
const input=document.getElementById("myinput")
const output=document.getElementById("output")

btn.addEventListener("click",function1)
function function1(){
    para.textContent=" you clicked on button"
};

btn.addEventListener("dblclick",myfunction)
function myfunction(){
    para.textContent=" double clicked on button"
};

para.addEventListener("mouseover", ()=>{para.textContent="mouse is on para"})
input.addEventListener("keydown",function(event){
output.textContent="you pressed:"+event.key;
});  hello "welcome to fsd"
