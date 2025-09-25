
const button1 = document.getElementById('button1');
const button2 = document.getElementById('button2');
const button3 = document.getElementById('button3');
const button4 = document.getElementById('button4');
const RunMesF = document.getElementById('RunMesF');
const RunMesB = document.getElementById('RunMesB');
const RunMesL = document.getElementById('RunMesL');
const RunMesR = document.getElementById('RunMesR');
RunMesF.hidden = true;
RunMesB.hidden = true;
RunMesL.hidden = true;
RunMesR.hidden = true;


button1.addEventListener('mousedown', function(){
flashingInterval = setInterval(() => {
    RunMesF.hidden =  !RunMesF.hidden;
},350)
})
button1.addEventListener('mouseup', function(){
    clearInterval(flashingInterval)
    RunMesF.hidden = true
    console.log("Button hit")
})
button2.addEventListener('mousedown', function(){
    FlashingInterval = setInterval(() => {
        RunMesB.hidden =  !RunMesB.hidden;
    },350)
})
button2.addEventListener('mouseup', function(){clearInterval(FlashingInterval),RunMesB.hidden = true})
button3.addEventListener('mousedown', function(){ FlaInt = setInterval(() => {RunMesR.hidden = !RunMesR.hidden;},350) })
button3.addEventListener('mouseup', function(){ clearInterval(FlaInt),RunMesR.hidden = true })
button4.addEventListener('mousedown', function(){ flashint = setInterval(() => {RunMesL.hidden = !RunMesL.hidden;},350) })
button4.addEventListener('mouseup', function(){ clearInterval(flashint),RunMesB.hidden = true
    RunMesL.hidden = true; })

