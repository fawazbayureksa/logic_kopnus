function showPyramid(number){
let n = 10;

for (let i = 1; i <= n; i++) {
    let result = '';

    for (let s = 1; s <= n - i; s++) {
        result += ' ';
    }

    let start = i % 10;

    // naik
    let temp = [];
    for (let j = 0; j < i; j++) {
        let num = (start + j) % 10;
        temp.push(num);
        result += num;
    }

    // turun (reverse tanpa elemen terakhir)
    for (let j = temp.length - 2; j >= 0; j--) {
        result += temp[j];
    }

    console.log(result);
}
}

showPyramid(10);