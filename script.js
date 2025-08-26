const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.textContent;

    if (value === 'C') {
      display.value = ''; // clear display
    } else if (value === '=') {
      display.value = eval(display.value); // calculate directly
    } else {
      display.value += value; // append pressed number/operator
    }
  });
});
