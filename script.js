'use strict';

//get DOM elements
const inputField = document.getElementById('input')

const clearBtn = document.getElementById('clear');
const allClearBtn = document.getElementById('all-clear');
const percentageBtn = document.getElementById('percentage');
const plusBtn = document.getElementById('plus');
const minusBtn = document.getElementById('minus');
const divideBtn = document.getElementById('divide');
const multiplyBtn = document.getElementById('multiply');
const equalBtn = document.getElementById('equal');
const decimalBtn = document.getElementById('decimal');

//retrieving and directly converting DOM elements to numbers
const oneBtn = document.getElementById('one');
const twoBtn = document.getElementById('two');
const threeBtn = document.getElementById('three');
const fourBtn = document.getElementById('four');
const fiveBtn = document.getElementById('five');
const sixBtn = document.getElementById('six');
const sevenBtn = document.getElementById('seven');
const eightBtn = document.getElementById('eight');
const nineBtn = document.getElementById('nine');
const zeroBtn = document.getElementById('zero');
const doubleZeroBtn = document.getElementById('doubleZero');

const one = Number(oneBtn.value);
const two = Number(twoBtn.value);
const three = Number(threeBtn.value);
const four = Number(fourBtn.value);
const five = Number(fiveBtn.value);
const six = Number(sixBtn.value);
const seven = Number(sevenBtn.value);
const eight = Number(eightBtn.value);
const nine = Number(nineBtn.value);
const zero = Number(zeroBtn.value);
const doubleZero = Number(doubleZeroBtn.value);

const button = document.querySelectorAll("button");

button.addEventListener("click", () => {
    console.log(Number(button.value));
});
