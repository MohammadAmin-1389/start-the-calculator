
let qustion = confirm("اول از همه خواهش میکنم حالت دارک مود رو فعال کن")


if(qustion == true){
   document.body.classList.add("dark")
}
else{
    document.body.classList.add("light")
}





let firstNumber = Number(prompt("عدد اولت رو وارد کن"))
let operation = prompt("عملیات مورد نظر رو وارد کن")
let secondNumber = Number(prompt("عدد دوم رو وارد کن"))

function integerNumbers(firstNumber, operation, secondNumber) {
    if (operation === "+") {
        let plus = firstNumber + secondNumber;
        alert("جوابت هست: " + firstNumber + " + " + secondNumber + " = " + plus);
    } 

    
    else if (operation === "-") {
        let plus = firstNumber - secondNumber;
        alert("جوابت هست: " + firstNumber + " - " + secondNumber + " = " + plus);
    } 
    else if (operation === "*") {
        let plus = firstNumber * secondNumber;
        alert("جوابت هست: " + firstNumber + " * " + secondNumber + " = " + plus);
    } 

    else if (operation === "/") {
        let plus = firstNumber / secondNumber;
        alert("جوابت هست : " + firstNumber + " / " + secondNumber + " = " + plus);
    } 


    else if (operation === "**") {
        let plus = firstNumber ** secondNumber;
        alert("جوابت هست : " + firstNumber + " ** " + secondNumber + " = " + plus);
    } 



    else {
        alert("من اینو پیشبینی نکرده بودم😒😒😒تو فقط میتونی از این کدها استفاده کنی(+ - * /)");
    }
}

integerNumbers(firstNumber, operation, secondNumber);











