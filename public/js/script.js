

let loginBTN = document.querySelector('.log');
loginBTN.addEventListener('click', displayLogin);



function displayLogin(){
    document.querySelector('.login').style.display = "flex";
    document.querySelector('.container').style.display = "none";
}
function closeLogin(){
    document.querySelector('.login').style.display = "none";
    document.querySelector('.container').style.display = "block";
}

function showPasswod(){
    let password = document.querySelector('.password');
    if(password.type === "password"){
        password.type = "text";
    }else{
        password.type = "password";
    }
} 

function switchForm(){
   document.querySelector("#signupForm").style.display = "none";
   document.querySelector("#signInForm").style.display = "flex";
}