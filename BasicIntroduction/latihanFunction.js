/*
SOAL :
Cek apakah panjang sebuah kata sandi diantara 5 dan 12.
Buatlah function untuk:
- Menghitung jumlah karakter
- Cek apakah panjang karakter antara 5 dan 12
*/ 
function hitungKarakter(str) {
    var hasil = str.length;
    return hasil;
}

function cekPanjang(karakter) {
    var strLength = hitungKarakter(karakter);
    if (strLength >= 5 && strLength <= 12) {
        return "Kata sandi diterima";
    } else {
        return "Masukkan karakter antara 5 dan 12";
    }
}

console.log(cekPanjang("123"));
console.log(cekPanjang("abcdefgh"));