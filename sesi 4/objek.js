let nama = "Robi"
let address = "Cisaat"
let age = 20

// objek
let mahasiswa = {
    "Nama" : "Yi",
    "alamat" : "Ionia",
    "age" : 27,
    "Prodi" : "TE",
    "Hobi" : ["Game", "Bola"],
    "info" : function(){
        console.log(`Nama : ${this.Nama}`);
    }
}

mahasiswa["Semester"] = 2
mahasiswa["Hobi"].push("renang")
console.log(mahasiswa.info());
console.log(mahasiswa["Nama"]);

// array of object

let mahasigma = [
    {
        "Nama" : "Yi",
        "alamat" : "Ionia",
        "age" : 27,
        "Prodi" : "TE",
        "Hobi" : ["Game", "Bola"],
        "info" : function(){
            console.log(`Nama : ${this.Nama}`);
        }
    },
    {
        "Nama" : "Akali",
        "alamat" : "Targon",
        "age" : 20,
        "Prodi" : "TI",
        "Hobi" : ["Voli", "Panah"],
        "info" : function(){
            console.log(`Nama : ${this.Nama}`);
        }
    }
]

console.log(mahasigma[1]);
// print hobipanah
console.log(mahasigma[1]["Hobi"][1]);

// print keyword
for(i in mahasiswa){
    console.log(i);
}

// keburu balik
// let minimum 

// for(let i = 1; i<mahasigma.length;i++){
    
// }
