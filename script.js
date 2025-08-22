//log in button functionlaity
document.getElementById("loginButton").
addEventListener('click',function(e){
    e.preventDefault()
    const mobilenumber = 1904538259;
    const pinNumber = 1234;
    const mlNumber = document.getElementById("mobileNumber").value 
    const mobileNumberValueConverted = parseInt(mlNumber)
    const pnNumber = document.getElementById("PinNumber").value 
    const pinNumberValueConverted = parseInt(pnNumber)
    if(mobilenumber === mobileNumberValueConverted && pinNumber === pinNumberValueConverted){
        window.location.href="./home.html"
    } else{
        alert("Invalid credientials")
    }
})