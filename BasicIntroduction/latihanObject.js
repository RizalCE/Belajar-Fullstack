/*
SOAL:
Buatlah method dari object berikut untuk menampilkan profil:
var caca = {
        :
        :
        :
}
Jika memanggil caca.sebutkanHobby();
hasilnya:
Hobby caca:
1. Nonton
2. Makan
*/ 
var caca = {
    nama : "Caca",
    berat : 45,
    tinggi : 155,
    hobby : ["Nonton","Makan"],

    sebutkanHobby : function() {
        console.log("Hobby caca:");
        for (var i = 0; i < this.hobby.length; i++) {
            console.log((i + 1) + ". " + this.hobby[i]);
        }
    }
}

caca.sebutkanHobby();