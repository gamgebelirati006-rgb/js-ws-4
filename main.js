let age = prompt("enter your age")
if (age >= 18) {
    console.log("you can vote");
} else if (age < 18) {
    console.log("you can not vote");
};
function checkPasswordStrength(password) {
    if (/^\d+$/.test(password)) {
        return "პაროლი უვარგისია  (მხოლოდ რიცხვებია)";
    }

    let length = password.length;
    if (length < 3) {
        return "პაროლი უარგისია  (ძალიან მოკლეა)";
    } else if (length >= 3 && length < 6) {
        return "პაროლი სუსტია ";
    } else if (length >= 6 && length < 8) {
        return "პაროლი მისაღებია ";
    } else if (length >= 8 && length <= 16) {
        return "პაროლი ძლიერია ";
    }
}

let password = prompt("enter your password");

alert(checkPasswordStrength(password));

function factorialCalculator(number) {
    if (number < 0) {
        console.log("factorial is less then 0");
        return;
    }

    let result = 1;
    for (let i = 1; i <= number; i++) {
        result *= i;
    }

    console.log(number + "! = " + result);
}

factorialCalculator(5);

function capitalizeFirstLetter(str) {
    if (!str) return "";

    return str.charAt(0).toUpperCase() + str.slice(1);
}

console.log(capitalizeFirstLetter("javascript"));
console.log(capitalizeFirstLetter("hello"));
console.log(capitalizeFirstLetter("world"));

function blankStringChecker(testString) {
    if (testString.trim() === "") {
        return "this string is blank";
    } else {
        return "this string is not blank";
    }
}
console.log(blankStringChecker("")); 
console.log(blankStringChecker("   "));   
console.log(blankStringChecker("hello")); 