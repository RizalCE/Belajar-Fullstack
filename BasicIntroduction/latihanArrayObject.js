// Membuat function untuk mengelompokkan jumlah anak yang lulus tiap kelasnya
/*
var students = [
    ["Charlie", "A", 87],
    ["Berno", "A", 75],
    ["Andi", "B", 81],
    ["Ella", "B", 73],
]

Hasilnya
[
    {
        class : "A",
        students : ["Charlie", "Berno"],
        score : [87, 75]
    },
    {
        class : "B",
        students : ["Andi", "Ella"],
        score : [81, 73]
    }
]
*/

var students = [
    ["Charlie", "A", 87],
    ["Berno", "A", 75],
    ["Andi", "B", 81],
    ["Ella", "B", 73],
]

function grouping(students) {
    var result = [];
    var tempObj = {};
    for (var i = 0; i < students.length; i++) {
        var name = students[i][0];
        var className = students[i][1];
        var score = students[i][2];

        if (!tempObj[className]) {
            tempObj[className] = {
                class: className,
                students: [],
                score: []
            };
            result.push(tempObj[className]);
        }
        tempObj[className].students.push(name);
        tempObj[className].score.push(score);
    }
    return result;
}

console.log(grouping(students));
console.log("");

function group(arr) {
    var hasil = [];
    var classA = {
        kelas: "A",
        murid: [],
        nilai: []
    }
    var classB = {
        kelas: "B",
        murid: [],
        nilai: []
    }

    for (var i = 0; i < arr.length; i++) {
        if (arr[i][1] === "A") {
            classA.murid.push(arr[i][0]);
            classA.nilai.push(arr[i][2]);
        } else {
            classB.murid.push(arr[i][0]);
            classB.nilai.push(arr[i][2]);
        }
    }
    hasil.push(classA);
    hasil.push(classB);

    return hasil;
}

console.log(group(students));