// * Build a stopwatch with setInterval.


let seconds = 0;
let timer ;

function startStopWatch(){
    timer = setInterval(()=>{
        seconds++;
        console.log(seconds)
    },1000);
}

function stopStopWatch(){
    clearInterval(timer)
}
function restSopWatch(){
    clearInterval(timer);
    seconds = 0;
    console.log(seconds);
}

function formatTime(seconds) {
    let mins = Math.floor(seconds / 60);
    let secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

startStopWatch()
// stopStopWatch()
// restSopWatch()