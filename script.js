let btn = document.querySelectorAll(".btn")
let input = document.querySelector("#input")
    let str = ""


btn.forEach((btns) => {
 

   
btns.addEventListener("click",()=>{
  
   let value = btns.innerHTML
  

if (value === "=") {
    
let expression = input.value
expression = expression.replace(/x/g,"*")
expression = expression.replace(/÷/g,"/")


expression = eval(expression)

input.value = expression

str = input.value






}


else if(value == "AC"){

input.value = ""
str = input.value


}






else {
    

str += value

input.value =  str

console.log(value)

}




})




});