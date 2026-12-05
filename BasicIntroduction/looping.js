// FOR i LOOP
for (var i = 0; i < 10; i++) {
    console.log(i+1);
}

// WHILE LOOP
var j = 0;
while (j < 10) {
    console.log(j+1);
    j++;
}

// NESTED LOOP
/*
Membuat tampilan seperti berikut :
1
12
123
1234
12345
*/ 
for (var i = 1; i <= 5; i++) {
    var baris = '';
    for (var j = 1; j <= i; j++) {
        baris += j;
    }
    console.log(baris);
}

