
function validateLogin() {

    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;

    if (email == "" || password == "") {

        document.getElementById("loginMessage").innerHTML =
        "Please fill in all fields.";

        return false;
    }

    else {

        document.getElementById("loginMessage").innerHTML =
        "Login form completed successfully.";

        return false;
    }
}

// sign up
function validateSignup() {

    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;
    var confirmPassword = document.getElementById("confirmPassword").value;

    if (name == "" || email == "" || password == "" || confirmPassword == "") {

        document.getElementById("signupMessage").innerHTML =
        "Please fill in all fields.";

        return false;
    }

    else if (password != confirmPassword) {

        document.getElementById("signupMessage").innerHTML =
        "Passwords do not match.";

        return false;
    }

    else {

        document.getElementById("signupMessage").innerHTML =
        "Your registration form is completed successfully.";

        return false;
    }
}
