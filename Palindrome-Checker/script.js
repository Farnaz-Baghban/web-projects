/* get elements 
Add Event Listener
 Empty Input Check
 Normalize Input
 Check Palindrome
 Update Result */

 /*get elements */
const textInput = document.getElementById("text-input");
const checkButton = document.getElementById("check-btn");
const resultDisplay = document.getElementById("result");

let isError= false;

/*Event Listener Setup*/
checkButton.addEventListener("click", () => {
    if (!/[^\s]/.test(textInput.value)) {
    alert("Please input a value.");
    return;
  }else if(invalidInputString(textInput.value)){
    return alert(" please add a valid input");
  }else{
    checkInputs();
  }
});

/*Normalize the input by removing non-alphanumeric characters and making it lowercase.*/
function cleanInputString(str) {
    const regex = /[^a-z0-9]/gi;
    const cleanedText= str.replace(regex, '');
    return cleanedText.toLowerCase();
  }

/*checks if the user is entering invalid input*/
function invalidInputString(str) {
  const regex = /[^a-z\s]/i;
  return regex.test(str);
}

/*Palindrome Detection Logic*/
function checkInputs() {
    const originalText = textInput.value;
    const cleanText = cleanInputString(originalText);
    const polindromization = cleanText.split('').reverse().join('');
    
    if (cleanText === polindromization) {
        resultDisplay.classList.remove("hidden");
        resultDisplay.textContent = `${originalText} is a palindrome.`;
      } else {
        resultDisplay.classList.remove("hidden");
        resultDisplay.textContent = `${originalText} is not a palindrome.`;
      }
}
