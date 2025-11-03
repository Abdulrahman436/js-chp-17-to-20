
// ans no 1

let multiarray =[ [],[],[] ]
console.log(multiarray)

// ans no 2

let matrix =[
    [0,1,2,3],
    [1,0,1,2],
    [2,1,0,1]
]
console.log(matrix)


// ans no 3

for (let i = 1; i <= 10; i++){
   console.log(i)
}


// ans no 4

// let number = +prompt("Enter the number for the multiplication table:");
// let length = +prompt("Enter the length of the table:");

// console.log(`Multiplication Table of ${number}:`);

// for (let i = 1; i <= length; i++) {
//   console.log(`${number} x ${i} = ${number * i}`);
// }


// ans no 5


let fruits = ["apple", "banana", "mango", "orange", "strawberry"];

console.log("Items in the array:");

for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}


// ans no 6

for(let i = 0; i <= 15; i++){
    console.log(i)
}


for(let i = 10; i >= 1; i--){
    console.log(i)
}


for(let i = 0; i <= 20; i++){
    if(i % 2 == 0){
    console.log(i)
    }
}


for(let i = 0; i <= 20; i++){
    if(i % 2 == !0){
    console.log(i)
    }
}


for (let i = 1; i <= 20; i++) {
     if(i % 2 == 0){
  console.log(i + "k");
  }
}


// ans no 7

let flag = false;
let items = ["cake","apple pie","cookie","chips","patties"]
let user =prompt("enter bakery items")

for(let i = 0; i < items.length; i++){
    if (user == items[i]){
        console.log("available in the bakery")
        flag = true
    }
}
if(flag==false){
    console.log("not available")
}



// ans no 8

let number =[24,53,78,91,12]
number.sort((a,b)=>b-a)
console.log(`largest number ${number[0]}`)


// ans no 10

for(let i = 1; i<=100 ; i++){
    if(i % 5 == 0){
        console.log(i)
    }
}





