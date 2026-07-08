// ===============================
// Contact Form Validation
// ===============================

const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    // Regular Expressions
    const namePattern = /^[A-Za-z\s]+$/;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[0-9]{10}$/;
    const subjectPattern = /^[A-Za-z\s]+$/;

    // Name Validation
    if(name === ""){
        alert("Please enter your full name.");
        return;
    }

    if(!namePattern.test(name)){
        alert("Name should contain only alphabets.");
        return;
    }

    // Email Validation
    if(email === ""){
        alert("Please enter your email address.");
        return;
    }

    if(!emailPattern.test(email)){
        alert("Please enter a valid email address.");
        return;
    }

    // Phone Validation
    if(phone === ""){
        alert("Please enter your phone number.");
        return;
    }

    if(!phonePattern.test(phone)){
        alert("Phone number must contain exactly 10 digits.");
        return;
    }

    // Subject Validation
    if(subject === ""){
        alert("Please enter the subject.");
        return;
    }

    if(!subjectPattern.test(subject)){
        alert("Subject should contain only letters.");
        return;
    }

    // Message Validation
    if(message === ""){
        alert("Please enter your message.");
        return;
    }

    if(message.length < 10){
        alert("Message should contain at least 10 characters.");
        return;
    }

    // Success
    alert("Message sent successfully!");

    // Clear Form
    form.reset();

    // Redirect after 1 second
    setTimeout(function(){

        window.location.href = "404.html";

    },1000);

});