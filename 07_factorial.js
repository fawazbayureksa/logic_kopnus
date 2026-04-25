function factorial(num) {

    console.log('Angka yang di input ' , num );
    let result = 1;
    for(i=1;i<= num;i++){
        result*=i;
    }   
    console.log('Hasil Dari Factorial ' ,result);
}


let num = 5;
factorial(num);