"use strict";

const form = document.querySelector(".form");
const formInput = document.querySelector(".form__input");
const errorMessage = document.querySelector(".form__error");
const signupSection = document.querySelector("#signup");
const successSection = document.querySelector("#success");
const successEmail = document.querySelector("#success-email");
const successTitle = document.querySelector("#success-title");
const btnDismiss = document.querySelector("#dismiss");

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

function showSuccess() {
    signupSection.hidden = true;
    successSection.hidden = false;
    successEmail.textContent = formInput.value.trim();
    successTitle.focus();
}

function showSignup() {
    signupSection.hidden = false;
    successSection.hidden = true;
    form.reset();
    formInput.focus();
}

form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!isValidEmail()) {
        showError();
    } else {
        clearError();
        showSuccess();
    }
});

formInput.addEventListener("input", () => {
    if (isValidEmail()) {
        clearError();
    }
});

btnDismiss.addEventListener("click", showSignup);