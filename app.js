function getBMI(weight, height) {

    height = height / 100;

    return weight / (height * height);

}

function calculateBMI() {

    let weight = document.getElementById("weight").value;

    let height = document.getElementById("height").value;

    let bmi = getBMI(weight, height);

    bmi = bmi.toFixed(2);

    if (bmi < 18.5) {
        status = ("น้ำหนักต่ำกว่าเกณฑ์")
    }
    else if (bmi < 23) {
        status = ("น้ำหนักสมส่วน")
    }
    else if (bmi < 25) {
        status = ("น้ำหนักเกินมาตรฐาน")
    }
    else if (bmi < 30) {
        status = ("เป็นโรคอ้วนระยะที่ 1")
    }
    else {
        status = ("เป็นโรคอ้วนระยะที่ 2")
    }
    document.getElementById("result").innerHTML = "ค่า BMI ของคุณคือ " + bmi + "<br>" + "อยู่ในเกณฑ์ : " + status
    document.getElementById("result").style.display = "block";
}

function getBMR(weightBMR, heightBMR, ageBMR, sex) {
    if (sex == "men") {
        bmr = (10 * weightBMR) + (6.25 * heightBMR) - (5 * ageBMR) + 5
    }
    else if (sex == "girl") {
        bmr = (10 * weightBMR) + (6.25 * heightBMR) - (5 * ageBMR) - 161
    }
    return bmr;
}

function calculateBMR() {
    let weightBMR = parseFloat(document.getElementById("weightBMR").value);
    let heightBMR = parseFloat(document.getElementById("heightBMR").value);
    let ageBMR = parseFloat(document.getElementById("ageBMR").value);
    let sex = document.getElementById("sex").value

    let bmr = getBMR(weightBMR, heightBMR, ageBMR, sex);

    bmr = bmr.toFixed(0);
    document.getElementById("resultBMR").innerHTML = "ค่า BMR ของคุณคือ " + bmr + " kcal";
    document.getElementById("resultBMR").style.display = "block";
}








function getBMRtdee(weightTDEE, heightTDEE, ageTDEE, sexTDEE) {

    let bmrTDEE;

    if (sexTDEE == "mentdee") {
        bmrTDEE =(10 * weightTDEE) +(6.25 * heightTDEE) -(5 * ageTDEE) + 5;
    }
    else if (sexTDEE == "girltdee") {
        bmrTDEE =(10 * weightTDEE) +(6.25 * heightTDEE) -(5 * ageTDEE) - 161;
    }

    return bmrTDEE;
}


function getTDEE(bmrTDEE, activity) {

    let multiplier;

    if (activity == "1") {
        multiplier = 1.2;
    }
    else if (activity == "2") {
        multiplier = 1.375;
    }
    else if (activity == "3") {
        multiplier = 1.55;
    }
    else if (activity == "4") {
        multiplier = 1.725;
    }
    else if (activity == "5") {
        multiplier = 1.9;
    }

    return bmrTDEE * multiplier;
}


function calculateTDEE() {

    let weightTDEE =parseFloat(document.getElementById("weightTDEE").value);
    let heightTDEE =parseFloat(document.getElementById("heightTDEE").value);
    let ageTDEE =parseFloat(document.getElementById("ageTDEE").value);
    let sexTDEE =document.getElementById("sexTDEE").value;
    let activity =document.getElementById("activity").value;

    let bmrTDEE = getBMRtdee(weightTDEE, heightTDEE, ageTDEE, sexTDEE);
    let tdee = getTDEE(bmrTDEE, activity);

    tdee = tdee.toFixed(0);

    document.getElementById("resultTDEE").innerHTML ="TDEE ของคุณคือ " + tdee + " kcal";
    document.getElementById("resultTDEE").style.display = "block";
}   

function toggleBMIInfo(){
    let box = document.getElementById("bmi-info");
    let arrow = document.getElementById("arrowBMI");
    
    if(box.style.display === "none"){
        box.style.display = "block";
        arrow.innerHTML = "v";
    }
    else {
        box.style.display = "none";
        arrow.innerHTML = ">"  
    }
}

function toggleBMRInfo(){
    let box = document.getElementById("bmr-info");
    let arrow = document.getElementById("arrowBMR");

    if (box.style.display === "none"){
        box.style.display = "block";
        arrow.innerHTML = "v";
    }
    else{
        box.style.display = "none";
        arrow.innerHTML = ">";
    }
}


function toggleTDEEInfo(){
    let box = document.getElementById("tdee-info")
    let arrow = document.getElementById("arrowTDEE")

    if (box.style.display === "none"){
        box.style.display = "block";
        arrow.innerHTML = "v";
    }
    else {
        box.style.display = "none";
        arrow.innerHTML = ">";
    }
}