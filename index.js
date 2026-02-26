let h,min,s,ms;
h = 0;
min = 0;
s = 0;
ms = 0;

let startBtn = document.querySelector("button:nth-child(1)");
let stopBtn = document.querySelector("button:nth-child(2)");
let resetBtn = document.querySelector("button:nth-child(3)");

let hText = document.querySelector("p:nth-child(1)");
let minText = document.querySelector("p:nth-child(2)");
let sText = document.querySelector("p:nth-child(3)");
let msText = document.querySelector("p:nth-child(4)");

let interval;

startBtn.addEventListener("click", function(){
    clearInterval(interval);
    interval = setInterval(startTimer, 10);
});

stopBtn.addEventListener("click", function(){
    clearInterval(interval);
});

resetBtn.addEventListener("click", function(){
    clearInterval(interval);
    h = 0;
    min = 0;
    s = 0;
    ms = 0;
    hText.textContent = "0h: ";
    minText.textContent = "0min: ";
    sText.textContent = "0s: ";
    msText.textContent = "0ms";
});

function startTimer(){
    ms++;
    if(ms == 100){
        ms = 0;
        s++;
        if(s == 60){
            s = 0;
            min++;
            if(min == 60){
                min = 0;
                h++;
            }
        }
    }
    hText.textContent = h + "h: ";
    minText.textContent = min + "min: ";
    sText.textContent = s + "s: ";
    msText.textContent = ms + "ms";
}