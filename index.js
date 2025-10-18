let home = document.getElementById("home")
let guest = document.getElementById("guest")
let homePoints = 0
let guestPoints = 0
let green = "#059669"
let red = "#BE123C"
let white = "#F9FAFB"

function checkColor(){
    if (homePoints > guestPoints) {
    home.style.color = green
    guest.style.color = red
   }else if (guestPoints > homePoints){
    home.style.color = red
    guest.style.color = green
   }else{
    home.style.color = white
    guest.style.color = white
   }
}

function add1PointHome(){
   homePoints += 1
   home.innerText = homePoints
   
   checkColor()
   
}

function add2PointHome(){
   homePoints += 2
   home.innerText = homePoints
   
   checkColor() 
}

function add3PointHome(){
   homePoints += 3
   home.innerText = homePoints
   
   checkColor()
}

function add1PointGuest(){
   guestPoints += 1
   guest.innerText = guestPoints
   
   checkColor()
}

function add2PointGuest(){
   guestPoints += 2
   guest.innerText = guestPoints
   
   checkColor()
}

function add3PointGuest(){
   guestPoints += 3
   guest.innerText = guestPoints
   
   checkColor()
}

function reset(){
   homePoints = 0
   guestPoints = 0
   home.innerText = homePoints
   guest.innerText = guestPoints
   
   checkColor() 
}