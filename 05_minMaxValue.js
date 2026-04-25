function minMaxValue(num) {
    let min = num[0];
    let max = num[0];

    for (let i = 0; i < num.length; i++) {
        for (let j = 0; j < num.length; j++) {

            if (num[j] < min) {
                min = num[j];
            }

            if (num[j] > max) {
                max = num[j];
            }
        }
    }

    console.log(min,max)
}

let num = [5,3,54,2,5,56,3,7,2,5,78]

minMaxValue(num)