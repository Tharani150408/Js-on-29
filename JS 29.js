let name=prompt("Enter your name")
let age=2025
let city=prompt("Enter your city name")
let hour = new Date().getHours();
switch (age){
    case 2025:
        let birth=prompt("Enter your year of birth")
        age-=birth
        if(age>=18){
        alert("You are " +age+ " So You are eligibile");
         }
        else

            {
        alert("You are not eligible")
            }
           
let message="";
if(hour<=12)
{
message="Good Morning";
}
  else if (hour>12 && hour<=18){
    message="Good Evening";
  }
  else{
    message="Good Night";
  }
  alert(message);
  alert("Iam here to help you");

  let student = {
  name: "Tharani",
  age: 20,
  city: "Chennai"
};

let jsonString = JSON.stringify(student);
console.log(jsonString);

let obj = JSON.parse(jsonString);
console.log(obj.name); 
console.log(obj.age);   
console.log(obj.city);

let a=prompt("Enter the value of a")
let b=prompt("Enter the value of b")
let c=Number(a)
let d=Number(b)
let e=Number(c+d)
let f=Nimber(c*d)
alert("The sum is "+e);
alert("The product is "+f);
}

