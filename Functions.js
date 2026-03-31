function missingCase(vari)
{
    console.log(vari+ " is missing !!!!");
}

missingCase("Koenigsegg Jesko Absolute");
missingCase("Mr.Krishnan Iyer");

function add(a,b){
    return a+b; 
}
console.log(add(5,10));


// GLobsl Scop of a variable

global_variable=1000;

function  demon(){
global_variable_in_Function=2000;
}

function camero()
{
var output;
if(global_variable!="undefined")
{
    console.log(global_variable);
    // output=global_variable+500;
    // console.log(output);
}
else{
    console.log("global_variable is not defined");
}

if(global_variable_in_Function!="undefined")
{
    console.log(global_variable_in_Function);
}
else
    {
    console.log("global_variable is not defined in function demon !!!!");
}
}
demon();
camero();


//Global vs local scope of a variable  (Local_variable > Global_variable)
 
var cube="Pyramid";

function type_cube(){
    var cube="Gear_cube";
console.log("The type of cube is: "+cube);
}
type_cube();
console.log("The type of cube is: "+cube);


//return boolear value using the return statement
function bool(a,b)
{
    return a>b;
}
console.log(bool(10,5));    

//Arrow function
const isEven = (num) => num%2===0;
num=10;
console.log("Is "+num+" an even number?\n Answer:"+isEven(num));

//passing an array as an argument to a function
function Sum(a,b,g,r,e,v)
{
    return a+b;;
}
var arr=[1,2,3,4,5];
console.log("Total Sum is: "+Sum(...arr));

//Arry function

function parray(...a){
for(let i=0;i<a.length;i++){
    console.log(a[i]);
}       

 let pro=1;
//  for(let i=0;i<arr.length;i++){
//     for(let j=0;j<arr.length;j++){
//         pro*=a[i][j];
//     }
//  }
//  return pro;
// // }
var a=[[1,2],[3,4],[5,6,4]];
//     console.log("Product of all elements in the 2D array is: "+parray(a));
}
