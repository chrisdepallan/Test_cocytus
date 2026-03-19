// let comp="Dell"
// console.log(`comedsdsd: ${comp}`)
// function hello(x:string):string{
//     let y:string="dsds"
//     var z:string="sfsf"
//     console.log(comp+x+"chris")
//     return "1" ;
// }
// function hello1(){
//     let y:string="dsds"
//     var z:string="sfsf"
//     console.log(z)
// }
// Variable initializations
/*this
is 
a multi
line 
cmd


let numVar: number = 42;
let strVar: string = "Hello TS";
let boolVar: boolean = true;
let arrVar: number[] = [1, 2, 3];
let objVar: { name: string; age: number } = { name: "Chris", age: 30 };
let anyVar: any = "Could be anything";

// Logging variables with ${} template literals
console.log(`numVar = ${numVar}`);
console.log(`strVar = ${strVar}`);
console.log(`boolVar = ${boolVar}`);
console.log(`arrVar = ${arrVar}`);
console.log(`objVar = ${JSON.stringify(objVar)}`);
console.log(`anyVar = ${anyVar}`);

// Checking types using typeof
console.log(`Type of numVar: ${typeof numVar}`);
console.log(`Type of strVar: ${typeof strVar}`);
console.log(`Type of boolVar: ${typeof boolVar}`);
console.log(`Type of arrVar: ${typeof arrVar}`); // "object" (arrays are objects in JS)
console.log(`Type of objVar: ${typeof objVar}`); // "object"
console.log(`Type of anyVar: ${typeof anyVar}`);

type User = {
    id: number;
    name: string;
    email?: string; // optional
};
let AesGcmParams:User= { id: 1, name: "Alice", email: "alice@example.com" };
console.log(typeof AesGcmParams,AesGcmParams)
let time:number=10;
if(time+1>2){
    console.log("dsd")
}
else{
    console.log("wqe")
}
let arrowx=(time:number):string=>{
if (time>=10 && time <16) return "At work"
else if(time<10 || time >=16) return "At Home"
else return "Error"
}
console.log(arrowx(10))
*/


// let pow=(x:number,y:number=2)=>x*y

// let weight:number=85
// let height:number=1.83
// let bmi:number=weight/pow(height)
// console.log(bmi)
// if(bmi<18.5)console.log("underweight")
//     else
// if(bmi>18.5 && bmi<25)console.log("normal weight")
// else console.log("overweight")
// let date="09:30 AM"
// let ampm=date.charAt(6)+date.charAt(7);

// console.log(ampm)
// type Date1 = {
//     hour: date.splice(0,1);
//     min: number;
//     x: string; // optional
// };
// let dateobj:Date

// dateobj.x="ds"


// console.log("Enter the time in Military timing ie 9:30 am will be 930 and 09:30pm will be 2130. minutes end at 0")
// let time=2170
// if(time%100>60)console.log("minutes should be less than 60")
//     else{
// if(time<930)console.log("early")
//     else
// if(time==930)console.log("ontime")
//     else
// if(time>930) console.log("late")
// }
// const dateObject = new Date("09:30 AM");
// console.log(dateObject)\
// let time :number=8;
// switch(time){
//     case 0: case 1: case 2: case 3: case 4: case 5: case 6  : case 20: case 21: case 22: case 23:
//     console.log("Good Night")
//     break;
//     case 7: case 8: case 9: case 10: case 11:
//         console.log("Good MrNG")
//     break
//     case 12: case 13: case 14: case 15: case 16:
//     console.log("Good Evening")
//     break
//     default:
//         console.log("Unexpected time value.");
//         break
// }
// function overlordingDemo(num1:number,num2:number){
//      console.log(typeof num1, typeof num2);

// }
// function overlordingDemo(arg1:any,arg2:any):any{
//     console.log(typeof arg1, typeof arg2);
// }
// overlordingDemo(1,2)




// type UserNamed = {
//   name: string;
//   print(): void;   // named method declaration
// };

// const userNamed: UserNamed = {
//   name: "Alice",
//   print() {
//     console.log("Hello from named method:", this.name);
//   },
// };

// userNamed.print(); // Hello from named method: Alice

// type UserArrow = {
//   name: string;
//   print: () => void; // arrow-function style property
// };

// const userArrow: UserArrow = {
//   name: "Bob",
//   print: () => {
//     console.log("Hello from arrow function:", this.name);
//   },
// };

// userArrow.print(); // Hello from arrow function: Bob


// const numbers: readonly number[] = [1, 2, 3, 4];

// numbers.push(5); // Error: Property 'push' does not exist on type 'readonly number[]'.
// numbers[0] = 10; // Error: Index signature in type 'readonly number[]' only permits reading.

// console.log(numbers); // Output: [1, 2, 3, 4]




// let newArray= numbers.map(num => num * 2);
// console.log(newArray);
// let oddNumbers = numbers.filter(num => num % 2 !== 0);
// console.log(oddNumbers);
