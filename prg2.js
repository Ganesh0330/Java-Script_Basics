var sentence= `hi my name is \"ganesh\" and I am Exploring \'aI tOOLS\'`;
console.log(sentence); 
 var  a=25;
  console.log(" the value entered is "+a);
  
/* the "prompt" works only in the browser Environment and note in teh node.js environment*/

//   let  gaa= prompt("Enter the age: ");
//     console.log("The age entered is: " + gaa);

// slash usage
 var sentence="1.Koegissegg Agera RS \n2.Bugatti Chiron \t3.Hennessey Venom F5\n \\ thes are some of the fastes cars of the world\b but there are more cars in the comptition of the fastes cars that is\r electric car Category\n";
console.log(sentence);


var vakya="bugatti  majorly builds the cars with" + "the famous w16 rngien but"+"this time they have introduces the v16 engine "+"in the Bugatti Tourbillion ";
console.log(vakya);

var s1="hey there\n";
var s2="lets do some home Workout using Dumbles!!!";
var s3=s1+" "+s2;
console.log(s3);
console.log(s1+=s2);

var car1="Koenigsegg Jesko Absolute";
console.log(car1.length);
console.log("The fastest car is "+car1+" whic can reacch up to a vopping 500km/h and even more ,not officially tested on the track but he output from t he Endine Dyno-Testig it is cpable of outraging the 500km/h mark");
console.log(car1[0]);
console.log(car1[car1.length-4]);

//Strings are Immutable in js
car1[0]="B";
console.log(car1);

function name( car1,car2,car3){
    var result ="";
    result+= car1+" is the fastest car in the world and it can reach a top spped of 500km/h.\n"+car2+" is also a very fast car with a top speed of 490km/h.\n"+car3+" is also a very fast car with a top speed of 480km/h.\n";
    return result;
}
console.log(name("Koenigsegg Jesko Absolute","Bugatti Chiron Super Sport 300+","Hennessey Venom F5"));