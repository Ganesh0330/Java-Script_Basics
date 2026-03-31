var number="ganesh";
if(number===25)
{
    console.log("The number is 25");
}
else{
    console.log("The number is not 25");
}   

//'=' is used for the Inetialization 
//'==' is used for the Checking Equality 
//'===' is used for checking Strict Equality (i.e with respect tot DAta type )
 
function Strict(a,b){
if(a===b)
{
    console.log("The values are strictly equal");
}
else
{
    console.log("The values are not strictly equal");
}
}

Strict(25,"25");


//Strict not equal to
function Strict_not_equal(a,b)
{
if(a!==b)
{
   console.log("The values are not strictly equal");
}
else
{
   console.log("The values are strictly equal");
}
}
Strict_not_equal(25,"25");

//Else-if statement
var marks=85;
if(marks>=90)
{
    console.log("Grade A");
}                                                                                         
else if(marks>=80)
{
    console.log("Grade B");
}

//Switch statement
var day=3;
switch(day)
{
    case 1:console.log("Monday");
    break;
    case 2:console.log("Tuesday");
    break;
    case 3:console.log("Wednesday");
    break; 
    case 4:console.log("Thursday");
    break;
    case 5:console.log("Friday");
    break;  
    case 6:console.log("Saturday");
    break;
    case 7:console.log("Sunday");
    break;

    default:console.log("Invalid day");
}

//
var arr1=[10,20,30,40,50];
var total=0;

for(let i=0;i<arr1.length;i++)
{
    total+=arr1[i];
}
console.log("\nTotal Sum is: "+total); 
