const display = document.getElementById("display");
const keys = document.getElementById("keys");
const calculator = document.getElementById("calculator");

function appendToDisplay(input)
{
      display.value += input;
}
function clearDisplay()
{
    display.value="";
}

function calculate()
{
     display.value = eval(display.value);
}

