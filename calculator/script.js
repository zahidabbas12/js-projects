//access display container
const display = document.getElementById('display');

function appendToDisplay(input) {
   display.value += input;
}

//funtion to clear display area 
function clearDisplay() {
   display.value = '';
}


//using eval to automatically calculatate the expression 
function calculate() {
    try{
        display.value = eval(display.value);
    } 
    catch(error) {
        display.value = 'Error';
}
}