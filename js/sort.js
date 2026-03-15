const l = console.log;
const MAX = 99, MIN = 0;
const DIV_MIN_H = 24;
const root = document.getElementById("root");
const content = root.querySelector("#content");
const indices = root.querySelector("#indices");
const statusText1 = root.querySelector("#statusText1");
const statusText2 = root.querySelector("#statusText2");


let divs=[];
let timeTimeOut = MAX;//for time select (+ ~pause)
let timeoutHolder=[];
let arrLength = 8;//28 max
let arr=[];
//indices: 0:i, 1:j, 2:isSwap [,3:remember]
let records=[];


let sortFuncHolder = {
    bubble: function (arr, arrLength) { bubbleSort(arr,arrLength); },
    selection: function (arr, arrLength) { selectionSort(arr,arrLength); },
    insertion: function (arr, arrLength) { insertionSort(arr,arrLength); },
    shell: function (arr, arrLength) { shellSort(arr,arrLength); },
    quick: function (arr, arrLength) { quickSort(arr, 0, arrLength-1); },
};

document.addEventListener("DOMContentLoaded", function () {

    /*let speedChS=document.getElementById('speedChS');
    l(speedChS.options[speedChS.selectedIndex].value);*/
    getArrLength();
    getTimeOutVal();
    let btns = document.getElementsByClassName('btn');
    for(let i=0;i<btns.length;i++){
        btns[i].addEventListener('click', sortBtnEventListener);
    }
});


function sortBtnEventListener(event){
    clearTimeoutOuts();
    getArrLength();
    getTimeOutVal();
    records=[];
    try {
        arr=Array.apply(null, new Array(arrLength)).map((el)=> random(MIN, MAX));
        divs=createDivs(arr);
        let indicesDivs = [];
        for (var i = 0; i < arrLength; i++) {
            indicesDivs.push(createDiv(i, false));
        }
        indices.textContent="";
        indices.append(...indicesDivs);
        content.textContent="";
        content.append(...divs);
        sortFuncHolder[event.target.innerText](arr, arrLength);
        run(0, divs, records.length, timeTimeOut);
        console.log(arr);
        console.log(records);
    }catch (e) {
        console.log(e);
        // window.location.reload();
    }
}
//get array length from input value or set default
function getArrLength(){
    let amountChI = document.getElementById('amountChI');
    let _thisValue=parseInt(amountChI.value);
    if(!isNaN(_thisValue) && _thisValue > 1 && _thisValue < 29 ){//min 2 and max 28
        arrLength=_thisValue;
    }/*else{
        amountChI.value=arrLength;//set default
    }*/
}

function getTimeOutVal() {
    let speedChS = document.getElementById('speedChS');
    let _thisValue=parseInt(speedChS.options[speedChS.selectedIndex].value);
    if(!isNaN(_thisValue) && _thisValue <= 2200 && _thisValue >= 100 ){
        timeTimeOut=_thisValue;
    }/*else{
        speedChS.value=timeTimeOut+'';//set default
    }*/
}
function swap(arr, i, j) {
    let temp=arr[i];
    arr[i]=arr[j];
    arr[j] = temp;
}
function swap2(arr, i, j) {
    swap(arr,i,j);
    content.textContent="";
    content.append(...arr);
    highlight(arr, {'f':i,'s':j},"#c52020");
}
///// R U N ///////////////////
function run(i, divs, length, time){
    if(i<length){
    	let timeout=
        setTimeout(function () {
            let fIndex = records[i][0],
                sIndex =records[i][1];
            //return default color to prev
            if(i>0){
                highlight(divs, {'f':records[i-1][0], 's':records[i-1][1] }, '#313131');
            }
            highlight(divs, {'f':fIndex, 's':sIndex }, '#a046a0');
            if(records[i][3]!==undefined){
                highlight(divs, {'s':sIndex}, '#a046a0');
                highlight(divs, {'f':fIndex}, '#314de9');
            }
            i++;
            if(records[i-1][2]===true){//if swap
                let timeout=
                setTimeout(function () {
                    swap2(divs, fIndex, sIndex);
                    run(i, divs, length, time);
                }, time);
                timeoutHolder.push(timeout);
            }else{
                //highlight(divs, {'f':fIndex, 's':sIndex }, '#1399a0');
                run(i, divs, length, time);
            }
        }, time);
        timeoutHolder.push(timeout);
    }else{
        for(let i=0;i<divs.length;i++){
            divs[i].style.backgroundColor="#5fa95f";
        }
    }
}

function highlight(arr, indexes, color) {
    if(indexes['f']!==undefined) {
        arr[indexes['f']].style.backgroundColor = color;
    }
    if(indexes['s']!==undefined){
        arr[indexes['s']].style.backgroundColor=color;
    }
}

function createDivs(arr) {
    let divs = [];
    for (let i=0; i< arr.length;i++){
        divs.push(createDiv(arr[i]));
    }
    return divs;
}

function createDiv(number, style=true) {
    let div = document.createElement("div");
    if (style) {
        div.className ="block";
        div.style.height = (DIV_MIN_H + number)+"px";
    }
    div.innerText = number;
    return div;
}

function bubbleSort(arr, length) {
    for (let i=0; i<length-1;i++){
        for (let j=0; j < length-i-1; j++){
            if( arr[j] > arr[j+1] ){
                swap(arr, j, j+1);
                records.push([j, j+1, true]);
            }
            records.push([j, j+1, false]);
        }
    }
}

function selectionSort(arr, length) {
    for(let i=0; i<length;i++){
        let min = i;
        records.push([min, i, false, true]);
        for(let j=i+1; j<length;j++){
            if(arr[min]>arr[j]){
                min=j;
                records.push([min, j, false, true]);
            }
            records.push([min, j, false, true]);
        }
        swap(arr,min,i);
        if(i!==min) { //do not highlight if there no actual swap
            records.push([min, i, true, true]);
        }
    }
}

function insertionSort(arr, length) {
    for(let i=1; i<length;i++){
        for(let j=i;j>0&&arr[j-1]>arr[j];j--){
            swap(arr, j-1,j);
            records.push([j-1, j, true]);
        }
        records.push([i, i-1, false]);
    }
}

function shellSort(arr, length){
	let h=1;
	let i2=0;
	while (h < length/3) h = 3*h + 1; // 1, 4, 13, 40, 121, 364, 1093, ...
	while(h>=1){
		for(let i=h; i<length;i++){
	        for(let j=i;j>=h&& arr[j-h]>arr[j];j-=h){
	        	swap(arr, j, j-1);
                records.push([j, j-1, true]);
	        }
	        //i2=i; if(i2>0) records.push([i, i-1, false]); //display moves more detail (i)

    	}
    	h=Math.floor(h/3);
	}
}

function clearTimeoutOuts(){
    for(let i=0;i<timeoutHolder.length;i++){
        clearTimeout(timeoutHolder[i]);
    }
}

function random(min, max) {
    return Math.floor(Math.random() * (max - min + 1) ) + min;
}


function quickSort(arr, lo, hi) {
    if (hi <= lo) return;   
    let j = partition(arr, lo, hi); // Partition (see page 291 [Pearson Algorithms]).
    quickSort(arr, lo, j-1); // Sort left part a[lo .. j-1].
    quickSort(arr, j+1, hi); // Sort right part a[j+1 .. hi].
}

// Partition into a[lo..i-1], a[i], a[i+1..hi].
function partition(arr, lo, hi) {
    let i = lo, j = hi+1; // left and right scan indices
    let v = arr[lo]; // partitioning item
    records.push[lo, lo, false];
    statusText1.innerText = "v: " + v;
    // Scan right, scan left, check for scan complete, and exchange.
    while (true) {
        while (v > arr[++i]) {
            records.push([lo, i, false]);
            statusText2.innerText = v + " > " + arr[i];
            if (i == hi) break;
        }
        while (v < arr[--j]) {
            records.push([lo, i, false]);
                statusText2.innerText = v + " < " + arr[j];
            if (j == lo) break;
        }
        if (i >= j) break;
        swap(arr, i, j);
        records.push([i, j, true]);
    }
    swap(arr, lo, j);
    records.push([lo, j, true]);
    return j; // with a[lo..j-1] <= a[j] <= a[j+1..hi].
}
