// IF - ELSE
/*
Membuat program untuk logika berikut :
Jika umur sudah atau lebih dari 17,
maka cetaklah "Bisa bikin KTP".
Jika tidak, maka cetak "Belum bisa bikin KTP".
*/ 
var umur = 16;
if (umur >= 17) {
    console.log("Bisa bikin KTP");
} else {
    console.log("Belum bisa bikin KTP");
}

// SWITCH CASE
/*
Membuat kode untuk memilih minuman.
Minuman yang tersedia adalah kopi dan teh dengan menggunakan switch-case.
*/ 
var minuman = "kopi";
switch (minuman) {
    case "kopi":
        console.log("Kamu pilih kopi");
        break;
    case "teh":
        console.log("Kamu pilih teh");
        break;
}

// NESTED IF
/*
Membuat aplikasi tiket masuk wahana dengan ketentuan sebagai berikut :
1. Jika anak berumur dibawah 17 tahun maka periksa lagi:
    > Jika tinggi anak dibawah 150 cm maka dilarang naik.
    > Jika tinggi anak minimal 150 cm maka boleh naik
2. Jika minimal 17 tahun boleh naik
*/ 
var tinggi = 165;
if (umur < 17) {
    if (tinggi < 150) {
        console.log("Dilarang Naik");
    } else {
        console.log("Boleh Naik");
    }
} else {
    console.log("Boleh Naik");
}