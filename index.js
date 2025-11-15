"use strict";

const ageText = document.querySelector(".ageText");

const submitBtn = document.querySelector(".submitBtn");

const output = document.querySelector(".outputH2");

let age;

submitBtn.onclick = () => {
  age = ageText.value;
  age = Number(age);
  if (age >= 18 && age <= 21) {
    output.textContent = "You are early adult";
  } else if (age >= 22 && age < 35) {
    output.textContent = `You are middle Adult`;
  } else if (age >= 35) {
    output.textContent = `You are Senior Citizen`;
  } else if (age >= 12 && age < 18) {
    output.textContent = `You are teenage guy`;
  } else if (age < 12) {
    output.textContent = `You are a Child`;
  } else {
    output.textContent = `Invalid input or NaN`;
  }
};
