// Membuat array yang diisi beberapa object sekaligus
var makanan = [
    { nama : "Nasi Goreng", asal : "Indonesia" },
    { nama : "Sushi", asal : "Jepang" },
    { nama : "Pizza", asal : "Italia" }
]
// cara akses array object
console.log(makanan[0]);
console.log(makanan[0].nama);
console.log(makanan[0].asal);

// LATIHAN
/*
Membuat function untuk:
Mengubah array dua dimensi menjadi array object
var items = [
    ["Asus", "laptop", 7500000],
    ["Dell", "laptop", 7000000],
    ["Corsair", "ram", 1250000]
]
*/ 
var items = [
    ["Asus", "laptop", 7500000],
    ["Dell", "laptop", 7000000],
    ["Corsair", "ram", 1250000]
]

function ubahKeObject(arr) {
    var hasil = [];
    for (var i = 0; i < arr.length; i++) {
        var obj = {
            name : arr[i][0],
            type : arr[i][1],
            price : arr[i][2]
        }
        hasil.push(obj);
    }
    return hasil;
}

console.log(ubahKeObject(items));
console.log("");

function changeToArrayOfObject(array2D) {
    var result = [];
    var tempObj = {};

    for (var i = 0; i < array2D.length; i++) {
        tempObj.name = array2D[i][0];
        tempObj.type = array2D[i][1];
        tempObj.price = array2D[i][2];
        result.push(tempObj);
        tempObj = {};
    }
    return result;
}

console.log(changeToArrayOfObject(items));