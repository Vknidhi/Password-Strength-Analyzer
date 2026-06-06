function togglePassword(){

    let password = document.getElementById("password");

    if(password.type === "password"){
        password.type = "text";
    }
    else{
        password.type = "password";
    }
}

function updateCheck(id,status,text){

    document.getElementById(id).innerHTML =
    status ? "✅ " + text : "❌ " + text;
}

function checkPassword(){

    let password =
    document.getElementById("password").value;

    let score = 0;
    let suggestions = [];

    let length = password.length >= 8;
    let upper = /[A-Z]/.test(password);
    let lower = /[a-z]/.test(password);
    let number = /[0-9]/.test(password);
    let special = /[^A-Za-z0-9]/.test(password);

    updateCheck("length",length,"Minimum 8 Characters");
    updateCheck("upper",upper,"Uppercase Letter");
    updateCheck("lower",lower,"Lowercase Letter");
    updateCheck("number",number,"Number");
    updateCheck("special",special,"Special Character");

    if(length) score++;
    else suggestions.push("Increase password length.");

    if(upper) score++;
    else suggestions.push("Add uppercase letters.");

    if(lower) score++;
    else suggestions.push("Add lowercase letters.");

    if(number) score++;
    else suggestions.push("Add numbers.");

    if(special) score++;
    else suggestions.push("Add special characters.");

    let result =
    document.getElementById("result");

    let bar =
    document.getElementById("strengthBar");

    if(score <= 2){

        result.innerHTML = "🔴 Weak Password";
        result.style.color = "red";

        bar.style.width = "33%";
        bar.style.background = "red";
    }
    else if(score <= 4){

        result.innerHTML = "🟠 Medium Password";
        result.style.color = "orange";

        bar.style.width = "66%";
        bar.style.background = "orange";
    }
    else{

        result.innerHTML = "🟢 Strong Password";
        result.style.color = "#00ff9d";

        bar.style.width = "100%";
        bar.style.background = "#00ff9d";
    }

    let box =
    document.getElementById("suggestions");

    if(suggestions.length){

        box.innerHTML =
        "<b>Security Recommendations:</b><br><br>" +
        suggestions.join("<br>");
    }
    else{

        box.innerHTML =
        "<b>Excellent!</b><br>Your password follows strong security practices.";
    }
}

function generatePassword(){

    let chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";

    let password = "";

    for(let i=0;i<14;i++){

        password += chars.charAt(
            Math.floor(Math.random()*chars.length)
        );
    }

    document.getElementById("password").value =
    password;

    checkPassword();
}