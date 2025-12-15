// //Max Value

//const { use } = require("react");

// var maxVal = Math.max(10,52,10,60,41,20,68,41,20);
// console.log(maxVal);

// //Min Value

// var minVal = Math.min(10,52,10,60,41,20,68,41,20);
// console.log(minVal);

// //Power Value

// var powVal = Math.pow(2,3);
// console.log(powVal);

// //abs (Absolute) Value convert negative to positive

// console.log(Math.abs(-5));
// console.log(Math.abs(-4));
// console.log(Math.abs(5));
// console.log(Math.abs(10.54));
// console.log(Math.abs(-5.2455));

// //sqrt (squire root) Value
// console.log(Math.sqrt(81));
// console.log(Math.sqrt(53));

// //Round the Value above 0.5
// console.log(Math.round(2.5));
// console.log(Math.round(2.4));

// //ceil add +1 to first value will not see 0.5 or 0.4 
// console.log(Math.ceil(2.5));
// console.log(Math.ceil(2.4));

// //Floor will pick first value
// console.log(Math.floor(2.5));
// console.log(Math.floor(2.4));

// //random will show value between 0 to 1 and it's value will not be fixed

// console.log(Math.ceil(Math.random()*6));
// console.log(Math.ceil(Math.random()*7));

// //Q # 1
// var Fruit = ["Apple","Mango","Banana","Grapes","Dates"];
// var randowIndex = Math.floor(Math.random()* Fruit.length);
// console.log(Fruit[randowIndex]);

// //Q # 2

// var uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
// var lowercase = "abcdefghijklmnopqrstuvwxyz";
// var digital = "012345674986";
// var specialChar = "!@#$%&*&%*";
// var allChar = uppercase+lowercase+digital+specialChar;
// var password = 10;
// var newPassword = "";

// for(var i = 1; i<= password;i++){
//   var randomIndex = Math.floor(Math.random() * allChar.length);
//   newPassword = newPassword + allChar[randomIndex];
// }
// console.log("Your Password is : ",newPassword);

///////--10/Dec/2025---///////

// var currentDate = new Date();
// console.log(currentDate);

// var currentDay = currentDate.getDate();
// console.log(currentDay);

// var currentM = currentDate.getMonth() + 1;
// console.log(currentM);

// var currentY = currentDate.getFullYear();
// console.log(currentY);

// var currentHour = currentDate.getHours();
// console.log(currentHour);

// var currentm = currentDate.getMinutes();
// console.log(currentm);

// var currents = currentDate.getSeconds();
// console.log(currents);

// var currentdat1 = currentDate.toDateString();
// console.log(currentdat1);

// var currentdat = currentDate.toLocaleDateString();
// console.log(currentdat);

// var currentTime = currentDate.toTimeString();
// console.log(currentTime);

// var currentTime1 = currentDate.toLocaleTimeString();
// console.log(currentTime1);


// //Question # 1

// var rightNow = new Date();
// var bDay = new Date('17 Nov 1996');

// var rightNowMil = rightNow.getTime();
// var bDayMil = bDay.getTime();
// var calculator = rightNowMil-bDayMil;
// var daysFormula = calculator / (1000*60*60*24*12*30);
// daysFormula = Math.floor(daysFormula);
// console.log(daysFormula,"Happy Birthday");

// //Question # 2

// var rightNow = new Date();
// var EidDay = new Date('19 Mar 2026');

// var rightNowMil = rightNow.getTime();
// var EidDayMil = EidDay.getTime();
// var calculator = EidDayMil-rightNowMil;
// var daysFormula = calculator / (1000*60*60*24*30);
// daysFormula = Math.floor(daysFormula);
// console.log(daysFormula , "Eid ul Fitr");

// //Question # 3

// var rightNow = new Date();
// var NextClass = new Date('12 Dec 2025 09:00:00');

// var rightNowMil = rightNow.getTime();
// var NextClassMil = NextClass.getTime();
// var calculator = NextClassMil-rightNowMil;
// var daysFormula = calculator / (1000*60*60);
// daysFormula = Math.floor(daysFormula);
// console.log(daysFormula , "Next Class");

//Question # 4

// var City = "Hyderabad";
// var change = City.replace("Hyder","Islam");
// console.log(change);

//////------Function--------////////

// function greetUser(user){
//     console.log("Hello" , user);
// }

// greetUser("Ahmed");
// greetUser("Ali");
// greetUser("Haseeb");

// function sumValue(n1,n2){
//     console.log("The Sum Value is",n1+n2);
// }

// sumValue(7,1);

//var friendList = ["Yaseen","Ali","Haseeb","Rehman"];

// function checkUser(parameter){    
//     if(friendList.indexOf(parameter) != -1){
//         greetUser(parameter);
//     }
//     else{
//         console.log(parameter,"is not my Firend");
//     }
// }
// checkUser("Naveed");

// function checkUser1(nAveed){
//     if(nAveed.length > 0){
        
//         for(var i = 0;i < nAveed.length;i++){
//             console.log(nAveed[i]);    
//         }
//     }
// }

//checkUser1(friendList);

// function playGame(n){
//     console.log("User Value" , n);
//     var computerValue = Math.floor(Math.random()*6);
//     console.log("Computer Value", computerValue);
//     if(computerValue == n){
//         console.log("Draw");
//     }
//     else if(computerValue > n){
//         console.log("Computer Won the Match");
//     }
//     else if(computerValue < n){
//         console.log("We Won the Match");
//     }
// }

var n3 = 0;
var n4 = 0;
var sign = "";

function numBer1(value) {
    n3 = value;
    console.log("User Value 1:", n3);
}

function numBer2(value) {
    n4 = value;
    console.log("User Value 2:", n4);
}

function siGne1(s) {
    sign = s;
    console.log("Signature:", sign);
}

function reslt() {
    let result;

    if (sign === "+") {
        result = n3 + n4;
    } else if (sign === "-") {
        result = n3 - n4;
    }else if (sign === "*") {
        result = n3 * n4;
    }else if (sign === "/") {
        result = n3 / n4;
    }else {
        result = "Invalid Sign";
    }
    console.log(`Result: ${n3} ${sign} ${n4} = ${result}`);
}

var n6 = 0;
var n7 = 0;

function a(value){
    n6 = value;
    console.log("Value if a is : ", n6);
}
function b(value){
    n7 = value;
    console.log("Value if b is : ", n7);
}
function anSwer(){
    var result = n6**2 + n6*n7 + n7**2;
    console.log("Answer of a² + ab + b²:" , result);
}