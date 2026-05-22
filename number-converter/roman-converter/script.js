const input = document.getElementById("number");
const button  = document.getElementById("convert-btn");
const output = document.getElementById("output");

button.addEventListener("click", ()=>{
    function inputCheker(input){
    if(input.value===-1){
        alert("Please enter a number greater than or equal to 1");
    }else if(input.value>=4000){
        alert("Please enter a number less than or equal to 3999");
    } else{}

}})

