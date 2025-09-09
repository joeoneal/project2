console.log("Connected!")

let button = document.querySelector("#dadjoke")
let joke = document.querySelector("#jokeText")
let colors = ["white", "black", "rgb(255, 105, 180)"]

button.onclick = function() {
    console.log("joke button clicked")
    fetch("https://icanhazdadjoke.com/", {
        headers: {
            "Accept": "application/json"
        }
    })
    .then(function(response) {
        return response.json(); 
    })
    .then(function(data) {
        console.log("The joke data is: ", data);
        console.log(data.joke); 
        jokeText.textContent = data.joke

        let randColor = colors[Math.floor(Math.random() * colors.length)]
        jokeText.style.color = randColor
    });
}

button.addEventListener("mouseover", function() {
    button.style.color = "rgb(255, 105, 180)"
    button.style.backgroundColor = "rgb(211, 211, 211)"
});

button.addEventListener("mouseout", function(){
    button.style.color = ""
    button.style.backgroundColor = ""
})