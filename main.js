// Hosting 

// console.log(x); // Cannot access 'x' before initialization
// console.log(y); // undefined 
// console.log(z); //Cannot access 'z' before initialization

// let x = 1 
// var y = 2  
// const z = 3  

// Reassignment 
// x= 10 // TRUE
// y= 20 // TRUE
// z= 30 // Assignment to constant variable


// Function scope 

// let x = 100 

// function test(){
//     let x= 10
//     console.log(x); // 10
// }
// test()

// console.log(x); // 100

// Closures

function counter(){
    let count = 0
    return function(){
        count++
        console.log(count);
    }
}


let print = counter()


print()
print()
print()