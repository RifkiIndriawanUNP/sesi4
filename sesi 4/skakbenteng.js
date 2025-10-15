let papanCatur = [
    ["*","R","*","*","*"],
    ["*","*","*","*","*"],
    ["*","*","*","*","*"],
    ["*","*","*","*","*"],
    ["*","*","*","*","*"],
    ["*","B","*","*","*"]
]

// console.log(papanCatur.length);
let barisR =0
let kolomR =0
let barisB =0
let kolomB =0

for(let i = 0; i<papanCatur.length; i++){
    for(let j = 0; j<papanCatur[i].length; j++){
        if(papanCatur[i][j]=="R"){
            barisR = i
            kolomR = j
        }
        else if(papanCatur[i][j]=="B"){
            barisB = i
            kolomB = j
        }
    }
}
console.log(`posisi Raja: ${barisR}, ${kolomR}`);
console.log(`posisi Benteng: ${barisB}, ${kolomB}`);

if(barisR == barisB || kolomR === kolomB){
    console.log("Skak");
}

