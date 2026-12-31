let compuertSelect = document.getElementById("select");
let winner = document.getElementById("winner");
let stone = document.getElementById("stone");
let paper = document.getElementById("paper");
let scissor = document.getElementById("scissor");
let userPoint = document.getElementById("userpoint");
let comPoint = document.getElementById("compoint");
let hidden = document.getElementById("hidden"); 

let comNumber = 0;
let userNumber = 0;

stone.onclick = () => {
    chois()
    computercoes();

    if (compuertturn === "Scissor") {
        userwin = "User Win";
        userNumber++;
        userPoint.innerText = userNumber;
    } else if (compuertturn === "Stone") {
        userwin = "Draw";
    } else if (compuertturn === "Paper") {
        userwin = "Computer Win";
        comNumber++
        comPoint.innerText = comNumber;
    }
    winer();
   
    let count = 0;
    let i = 1;

    const intervalId = setInterval(() => {
        count++;
  
        paper.style.marginTop = `${count + 7}vmin`;
        scissor.style.marginTop = `${count + 7}vmin`;
        stone.style.transform = `perspective(500px) rotateY(${count * 30}deg)`;
        stone.style.marginTop = `-${count + 7}vmin`;

        if (count >= 12) {
            clearInterval(intervalId);
        }
        }, 40);
        compuertSelect.innerText = compuertturn;
        stone.classList.add("stone");
        stone.innerText = "";

        scissorB();
        paperB();
};


paper.onclick = () => {
    chois()
    computercoes();

    if (compuertturn === "Scissor") {
       userwin = "Computer Win";
        comNumber++
        comPoint.innerText = comNumber;
    } else if (compuertturn === "Stone") {
         userwin = "User Win";
        userNumber++;
        userPoint.innerText = userNumber;
    } else if (compuertturn === "Paper") {
        userwin = "Draw";
    }
    winer()

    let count = 0;
    let i = 1;

    const intervalId = setInterval(() => {
        count++;  
        stone.style.marginTop = `${count + 7}vmin`;
        scissor.style.marginTop = `${count + 7}vmin`;
        paper.style.transform = `perspective(500px) rotateY(${count * 30}deg)`;
        paper.style.marginTop = `-${count + 7}vmin`;

        if (count >= 12) {
            clearInterval(intervalId);
        }
    }, 40);

    paper.classList.add("paper");
    paper.innerText = "";

    stoneB()
    scissorB()
};

scissor.onclick = () => {
    chois()
    computercoes();

    if (compuertturn === "Scissor") {
       userwin = "Draw";
    } else if (compuertturn === "Stone") {
         userwin = "Computer Win";
        comNumber++
        comPoint.innerText = comNumber;
    } else if (compuertturn === "Paper") {
        userwin = "User Win";
        userNumber++;
        userPoint.innerText = userNumber;
    }
    winer();
    
    let count = 0;
    let i = 1;

    const intervalId = setInterval(() => {
        count++;  
        paper.style.marginTop = `${count + 7}vmin`;
        stone.style.marginTop = `${count + 7}vmin`;
        scissor.style.transform = `perspective(500px) rotateY(${count * 30}deg)`;
        scissor.style.marginTop = `-${count + 7}vmin`;

        if (count >= 12) {
            clearInterval(intervalId);
        }
    }, 40);

    scissor.classList.add("scissor");
    scissor.innerText = "";
    stoneB();
    paperB();
};

function computercoes  () {
    
    let random = Math.floor(Math.random() * 10);
    if (random === 0) {
        Math.floor(Math.random() * 10);
    } else {
        if (random < 4) {
            compuertturn = "Stone";
        } else if (random > 3 && random < 7 ) {
            compuertturn = "Paper";
        } else if (random > 6 ) {
            compuertturn = "Scissor";
        }
    }
    hidden.classList.remove("hidden");
}

function chois () {

    let words =["stone", "paper" , "scissor"]
    let cot = 0;
    let j =1;

    const intervalIdb = setInterval(() => {
        cot++;
        if (j === 3 ) {
            j = 0;
            compuertSelect.innerText = words[j];

            } else {
                compuertSelect.innerText = words[j];
            }
        j++  
        if (cot >= 12) {
            clearInterval(intervalIdb);
            compuertSelect.innerText = compuertturn;
        }
    }, 40);
}

function stoneB () {
    stone.classList.remove("stone");
    stone.innerText = "Stone"; 
}

function paperB () {
    paper.classList.remove("paper");
    paper.innerText = "Paper";
}

function scissorB () {
    scissor.classList.remove("scissor");
    scissor.innerText = "Scissor"; 
}

function winer () {
    let i = 0;
    let sat = 0;
    const looping = setInterval(() => {
        sat++;
        if (i === 0) {
            winner.innerText = ".";
            i++
        } else if ( i === 1) {
            winner.innerText = ". .";
            i++
        } else if (i === 2) {
            winner.innerText = "...";
            i++
        } else {
            winner.innerText = "....";
            i = 0;
        }
    } , 50 ) 
    setTimeout(() => {
        clearInterval(looping)
        winner.innerText = userwin;
    }, 500);
}
