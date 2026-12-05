// FUNCTION
// Membuat fungsi untuk memeriksa bilangan ganjil atau genap
function cek (angka) {
    if (angka % 2 === 0) {
        console.log("Genap");
    } else {
        console.log("Ganjil");
    }
}

cek(5);

// Modular Function
/*
Membuat 2 fungsi untuk:
1. Mengubah kalimat menjadi larik
2. Menghitung jumlah elemen dalam larik
*/

function splitToArray(str) {
    var tempArray = str.split(" ");
    return tempArray;
}

function jumlahKata(kalimat) {
    var result = splitToArray(kalimat);
    var arrayLength = result.length;
    return arrayLength;
}

console.log(jumlahKata("Hello Selamat Pagi"));