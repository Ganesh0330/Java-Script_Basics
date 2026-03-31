var obj={
    "Brand":"BMW",
    "Model":"M4 Competition",
    "Year":2021,
    "Color":"Black",
    "Price":'1,25,00,000',
}

console.log(obj);

delete obj.Color;

//Accessing object properties
console.log(obj.Brand);
console.log(obj["Model"]);
console.log(obj['Price']);

//Adding new property to the object
obj.Engine="3.0L Twin-Turbocharged Inline-6";
console.log(obj);

//Accessing using Arrow function
var getBrand=()=>{
    return obj.Brand;
}
console.log(getBrand());

var engine={
    1:"V6",
    2:"500hp",
    3:"600 Nm",  
    4:"4.0L",
    5:"Petrol-powered",
    6:"Twin-Turbocharged",
};
//changing the value of an existing property
engine[1]="V8";
console.log(engine);

var number=3;
console.log("The engine torque is: "+engine[number]);

//Adding new property to the object
engine[7]="All-wheel drive";
console.log(engine);    

//deleting a property from the object
delete engine[5];
console.log(engine);

//lookup using object
function getCarModel(company){
var brand="";
var car = {
    "BMW":"M4 Competition",
    "Audi":"RS5",
    "Mercedes":"AMG C63",
    "Porsche":"911 Turbo S",
    "Lamborghini":"Huracan EVO",
    "Ferrari":"F8 Tributo",
    "McLaren":"720S",
    "Aston Martin":"Vantage",
    "Bugatti":"Chiron",
}
brand=car[company];
return brand;
}
console.log(getCarModel("BMW"));
console.log(getCarModel("Lamborghini"));


//Car profiles using objects
var catelogue=[
    {
    "Brand":"BMW",
    "Model":"M4 Competition",
    "Year":2021,
    "Color":"Black",
    "Price":'1,25,00,000',
    },
    "Brand":""
        
]