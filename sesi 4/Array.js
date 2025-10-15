let fruits = [
    ["apple",10000],
    ["Nanas", 5000],
    ["Pepaya", 7000]
]

// console.log(fruits);
// console.log(`Size ${fruits.length}`);
// console.log(fruits[0]);
// console.log(fruits[1][1]);

// for(let i = 0; i<fruits.length;i++){
//     console.log(fruits[i]);
    
// }

// for(let i = 0; i<fruits.length;i++){
//     console.log(fruits[i][0]);
    
// }

// for(let i = 0; i<fruits.length;i++){
//     for(let j = 0; j<fruits.length; j++){
//         console.log(fruits[i][j]);     
//     }
// }
let harga = 0
let loop = 0
for(let i = 0; i<fruits.length;i++){
     console.log(fruits[i][1]);
     harga += fruits[i][1]
     loop++
}

console.log(`rata2: ${harga/loop}`);
console.log(loop);
