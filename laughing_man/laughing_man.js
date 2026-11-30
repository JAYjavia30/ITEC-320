const SQUARE_COUNT=3;
const TIMER_SPEED=10;
const SPEED=2;

const firstSquare= document.querySelector("#square");

firstSquare.style.left="225px"; //width/2 - bowwidth/2
firstSquare.style.top= "175px";

firstSquare.addEventListener("click", ()=>{
    alert("OMG YOU CLCIKED ME");
});

firstSquare.addEventListener("mouseover", ()=>{
    firstSquare.style.backgroundColor=getRandomColor();
});

// All other Squares
for(let i=0; i<SQUARE_COUNT; i++){
    let square= document.createElement("img");
    square.src="laughing_man.jpg";
    square.alt="Catch the laughing man";
    square.className="square";
    square.style.left="225px";
    square.style.top="175px";

    square.addEventListener("mouseover", ()=>{
        square.src="orochimaru.jpg";
    });

     square.addEventListener("mouseout", ()=>{
        square.src="laughing_man.jpg";
    });

    box.appendChild(square);
}

Array.from(box.children).forEach(
    (element) =>{
        let dx = SPEED * (Math.random()*2-1);
        let dy = SPEED * (Math.random()*2-1);
        let x = parseInt(element.style.left);
        let y = parseInt(element.style.top);
        setInterval(()=>{
            if(x<=0 || x  >=450){
                dx*=-1;
                element.style.borderColor=getRandomColor();
                element.style.backgroundColor=getRandomColor();
            }
            if(y<=0 || y  >=350){
                dy*=-1;
                element.style.borderColor=getRandomColor();
                element.style.backgroundColor=getRandomColor();
            }
            x = x + dx;
            y = y + dy;
            element.style.left = x + "px";
            element.style.top = y + "px";

        },TIMER_SPEED);
    }
);

function getRandomColor(){
    let possibleLetters = "0123456789ABCDEF";
    let color="#";
    for(let i = 0;i <6;i++){
        let position = parseInt(Math.random()*
        possibleLetters.length)
        color+=possibleLetters.charAt(position);
    }
    return color;
}