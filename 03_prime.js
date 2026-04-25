// Buat algoritma program untuk menentukan bilangan prima dari n_awal sampai dengan n_akhir
function showPrime(num,target){
    let result = '';
    for(i=num;i <= target;i++){
        if(isPrime(i)){      
            result+=i +' '
        }
    }
    console.log(result)
}

function isPrime(n) {
    if (n <= 1) return false;

    // Math.sqrt ini pengganti i * i <= n
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }

    return true;
}

showPrime(1,100)