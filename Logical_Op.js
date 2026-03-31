// Logical Operators in JavaScript
// Logical AND (&&), Logical OR (||), Logical NOT (!)
var num=10;
if(num>5 && num<15){
    console.log(num+" is greater than 5 and less than 15");
}

if(num>5 || num>15){
    console.log(num+" is greater than 5.");
}
else{
    console.log(num+" is greater than 15.");
}

var isStudent=true;
if(!isStudent){
    console.log("The person is not a student");
}
else{
    console.log("The person is a student");
}