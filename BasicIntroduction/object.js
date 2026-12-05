// OBJECT
/*
Membuat sebuah fungsi untuk soal berikut:
Ubah array berikut menjadi object
var buah = ["Durian", 75000, true];
*/ 
function ubahKeObjek(array) {
    var hasil = {};
    hasil.jenis = array[0];
    hasil.harga = array[1];
    hasil.enak = array[2];
    return hasil;
}

console.log(ubahKeObjek(["Durian", 75000, true]));

// METHOD
// Method dalam object adalah fungsi yang berada dalam object
var mobil = {
    // key
    name : "Civic",
    cc : 5000,

    // method
    startEngine : function() {
        console.log("Mesin nyala");
    }
}