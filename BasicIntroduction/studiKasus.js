// CEK BILANGAN PRIMA

function checkPrima(angka) {
    var faktor = 0;
    for (var i = 1; i <= angka; i++) {
        if (angka % i === 0) {
            faktor++;
        }
    }
    if (faktor === 2) {
        return true;
    } else {
        return false;
    }
}

console.log(checkPrima(5));
console.log(checkPrima(10));
console.log("");

// MENGUBAH KE HURUF KAPITAL
function changeToCapital(str) {
    var temp = String(str);
    return temp.toUpperCase();
}

console.log(changeToCapital("hello world"));
console.log(changeToCapital("mAKan Nasi"));
console.log("");

// MENCARI NILAI MIN MAX
function nilaiMinMax(arrayAngka) {
    var buffer = {
        max : arrayAngka[0],
        min : arrayAngka[0]
    };

    for (var i = 0; i < arrayAngka.length; i++) {
        if (arrayAngka[i] > buffer.max) {
            buffer.max = arrayAngka[i];
        }
        if (arrayAngka[i] < buffer.min) {
            buffer.min = arrayAngka[i];
        }
    }
    return buffer;
}

console.log(nilaiMinMax([10, 3, 5, 12, 7]));
console.log("");

// MENGHITUNG HURUF VOKAL
function countVokal(huruf) {
    var pembanding = ['a', 'i', 'u', 'e', 'o'];
    var total = {
        a : 0,
        i : 0,
        u : 0,
        e : 0,
        o : 0
    }
    
    for (var i = 0; i < huruf.length; i++) {
        var karakter = huruf[i].toLowerCase();
        if (pembanding.includes(karakter)) {
            total[karakter]++;
        }
    }
    return total;
}

console.log(countVokal("makan nasi goreng"));
console.log("");

// MENCARI RATA-RATA TERBESAR
function findAverageMax(arr2D) {
    var maxAvg = 0;
    var indexMax = 0;
    for (var i = 0; i < arr2D.length; i++) {
        var total = 0;
        for (var j = 0; j < arr2D[i].length; j++) {
            total += arr2D[i][j];
            var rataRata = total / arr2D[i].length;
        }
        if (rataRata > maxAvg) {
            maxAvg = rataRata;
            indexMax = i;
        }
    }
    return "Array ke " + (indexMax+1) + " merupakan rata-rata terbesar";
}

console.log(findAverageMax([
    [10, 3,  5,  7, 5],
    [5 , 6,  4,  1, 2],
    [7 , 8, 12, 10, 5]
]));
console.log("");

function findAvgMx(array2D) {
    var result = [];
    for (var i = 0; i < array2D.length; i++) {
        result.push(avgArray(array2D[i]));
    }

    var max = result[0];
    var index = 0;
    for (var i = 0; i < result.length; i++) {
        if (max < result[i]) {
            max = result[i];
            index = i;
        }
    }
    return "Array ke " + (index+1) + " merupakan rata-rata terbesar";
}

function avgArray(arr) {
    var total = 0;
    for (var i = 0; i < arr.length; i++) {
        total += arr[i];
    }
    return total/arr.length;
}

console.log(findAvgMx([
    [10, 3,  5,  7, 5],
    [5 , 6,  4,  1, 2],
    [7 , 8, 12, 10, 5]
]));
console.log("");