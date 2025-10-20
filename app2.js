let h1=document.getElementById('h1')
var email=document.getElementById("email")
var password=document.getElementById("password")

function addtext(){
    console.log(h1)
    h1.innerText="my name is shahmeer"
}
function login(){
    console.log(email.value)
    console.log(password.value)
    
    if(email.value!==''  && password.value!==''){
        window.location.href='./home.html'
    }else
        // alert('welcome')
        alert('please enter email and password')

    }