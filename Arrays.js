var g=[[1,2,3],[4,5,6],[7,8,9]];
console.log(g);
console.log(g[0]);
console.log(g[1][2]);

var h=["alex",42,true,0.24,"Rimac Nevera"];
console.log(h);
console.log(h[3]);

//Arrays are mutable in js i.e we can change the value of the array elements.
var numb=[1,2,3,4,5,6,7,8,9];
numb[5]=346;
console.log(numb);

var ank=[[11,24,54],[43,53,64],[34,54,76],[[23,45,67],23,462]];
console.log(ank);

//Accessing the elements of the nested array
console.log(ank[3][0][1]);
console.log(ank[2][2]);
console.log(ank[3][2]);

//Push method is used to add the element at the end of the array.
ank.push(78);
console.log(ank);
var food=["Pizza","Burger","Pasta","Sushi"];
ank.push(food);
console.log(ank);

var agoo=[[11,24,54],[43,53,64],[34,54,76],[[23,45,67],23,462]];
//pop method is used to remove the last element of the array and it returns the removed element.
var remove_last_element=agoo.pop();
console.log(remove_last_element);
console.log(agoo);

//shift method is used to remove the first element of the array and it returns the removed element.
var remove_first_element=agoo.shift();
console.log(remove_first_element);
console.log(agoo);

//unshift method is used to add the element at the beginning of the array.
var numbur=[1,2,3,4,5];
numbur.unshift(0);
console.log("***********////////////");
console.log(JSON.stringify(numbur));

//PUSH method is used to add the element at the end of the array.
numbur.push(6);
console.log(numbur);


var ban=["Ganesh"];
console.log(ban[1])
