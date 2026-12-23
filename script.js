"use strict";

/*
   IST 226 Final Portfolio Project
   Author: Christian A. López Torres
   Date: April 25, 2026
   Filename: script.js
*/

window.addEventListener("DOMContentLoaded", function () {
   setupSmoothScrolling();
   setupFormValidation();
   setCurrentYearMessage();
});

function setupSmoothScrolling() {
   var navLinks = document.querySelectorAll('.main-nav a[href^="#"]');

   navLinks.forEach(function (link) {
      link.addEventListener("click", function (event) {
         var targetId = this.getAttribute("href");
         var targetElement = document.querySelector(targetId);

         if (targetElement) {
            event.preventDefault();
            targetElement.scrollIntoView({
               behavior: "smooth",
               block: "start"
            });
         }
      });
   });
}

function setupFormValidation() {
   var form = document.querySelector("form");
   var message = document.getElementById("form-message");

   if (!form || !message) {
      return;
   }

   form.addEventListener("submit", function (event) {
      var nameField = document.getElementById("student-name");
      var emailField = document.getElementById("student-email");
      var reflectionField = document.getElementById("course-reflection");

      var errors = [];

      if (nameField.value.trim() === "") {
         errors.push("Please enter your name.");
      }

      if (emailField.value.trim() === "") {
         errors.push("Please enter your email address.");
      } else if (!isValidEmail(emailField.value.trim())) {
         errors.push("Please enter a valid email address.");
      }

      if (reflectionField.value.trim().length < 15) {
         errors.push("Please write a reflection of at least 15 characters.");
      }

      if (errors.length > 0) {
         event.preventDefault();
         message.style.color = "#b00020";
         message.textContent = errors.join(" ");
      } else {
         message.style.color = "#1f6f2a";
         message.textContent = "Form looks complete and ready to submit.";
      }
   });

   form.addEventListener("reset", function () {
      message.style.color = "#b00020";
      message.textContent = "";
   });
}

function isValidEmail(email) {
   return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function setCurrentYearMessage() {
   var footer = document.querySelector(".site-footer p");
   var today = new Date();

   if (footer) {
      footer.setAttribute(
         "title",
         "Final portfolio completed and prepared for submission on " + today.toDateString() + "."
      );
   }
}