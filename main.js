// 1 (متغير يخزن اسم شخص)

let name = "Wafaa"
console.log("Name is: " + name) 

// ===========================================
// 2 (متغير يخزن GPA)

let gpa = 4
console.log("gpa is: " + gpa)

// ===========================================
// 3 (function "yourResult" , if (GPA) )

function yourResult(name , gpa){
    console.log ("welcome " + name + ", Your GPA is: " + gpa)

    if(gpa < 3){
        console.log("Sorry, you failed")
    }
    else{
        console.log("Congratulation, you succeed");
        
    }
}

yourResult(name , gpa)