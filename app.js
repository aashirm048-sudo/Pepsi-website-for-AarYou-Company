
let button = document.getElementById("btn")
button.addEventListener("click",(e)=>{
    e.preventDefault()
    let firstname = document.getElementById("firstname").value.trim()
    let lastname = document.getElementById("lastname").value.trim()
    let email = document.getElementById("email").value.trim()
    let password = document.getElementById("password").value.trim()
    let Address = document.getElementById("Address").value.trim()
    console.log(firstname,lastname,email,password,Address)
    if (!firstname || !lastname || !Address) {
        alert("Plz Enter the Firstname lastname and Address")
        return;
    }
    if (!email || !password ) {
        alert("Plz Enter the Email and Password")
        return;
    }
    if (password.length > 6) {
        alert("Password must be atleast 6 numbers")
        return;
    }
    alert("From filled successfully Thank You!")
})