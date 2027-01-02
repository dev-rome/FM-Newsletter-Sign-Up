"use strict";

const form = document.querySelector(".form");
const formInput = document.querySelector(".form__input");
const errorMessage = document.querySelector(".form__error");

function isValidEmail() {
    const email = formInput.value.trim();
    if (!email) return false;
    return formInput.checkValidity();
}

function showError() {
    errorMessage.textContent = "Valid email required";
    formInput.setAttribute("aria-invalid", true);
}

function clearError() {
    errorMessage.textContent = "";
    formInput.removeAttribute("aria-invalid");
}

form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!isValidEmail()) {
        showError();
    } else {
        clearError();
    }
});