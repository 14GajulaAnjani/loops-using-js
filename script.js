// i am taking an example of 153 number
console.log("Number:-153");

//  the sum of digits ex:153=9  i am using here while loop 
let num=153;
let sum=0;
while(num>0){       
// the for loop also take like for(;num>0;)
  sum += num%10;
  num=Math.floor(num/10);
}console.log("The sum of digits is",sum);
// the output will be 9

// Armstrong

let num1=153;
let original=num1;
let sum1=0;
let digit;
while(num1>0){
  digit=num1%10;
  sum1=sum1+(digit*digit*digit);
  num1=Math.floor(num1/10);
}if(sum1==original){
  console.log("Is it Armstrong Number?yes");
  
}else{
  console.log("Is it Armstrong Number?No");
}


// prime number
let num2=153;
let isprime=true;
let i=2;
for(i;i<num2;i++){
  if(num2%i==0){
    isprime=false;
  }
}
if(isprime){
  console.log("Is it prime?Yes");
  
}else{
  console.log("Is it prime?No");
  
}

// factors of 153
let num3 = 153;

let factorsList = "";     

for (let j = 1; j <= num3; j++) {
  if (num3 % j == 0) {
    factorsList += j + " ";  
  }
}

console.log("Factors:-", factorsList);   