var button = document.getElementById("rollButton");
var playerScore = 0;
var playerScore2 = 0;

button.onclick = function() {
    playDice();
}

function playDice(){
var randomNumber1 = Math.floor((Math.random() * 6) + 1 );
var randomNumber2 = Math.floor((Math.random() * 6) + 1 );

document.querySelector(".img1").setAttribute("src", randomizer(randomNumber1));
document.querySelector(".img2").setAttribute("src", randomizer(randomNumber2));

function randomizer(a){
    var randDice = "./images/dice" + a + ".png";
    return randDice;
}

if(randomNumber1 > randomNumber2){
    playerScore++;
    document.querySelector("h1").innerHTML = "🚩 Player 1 Wins";
}
else if(randomNumber1 < randomNumber2){
    playerScore2++;
    document.querySelector("h1").innerHTML = "Player 2 Wins 🚩";
}
else{
    document.querySelector("h1").innerHTML = "🚩 DRAW 🚩" ;
}

document.querySelectorAll("h2")[0].innerHTML = "Score: " + playerScore;
document.querySelectorAll("h2")[1].innerHTML = "Score: " + playerScore2;
}