
function oddEven(num){

    for(i=1;i<=num;i++){
        if(i % 2 != 0){
           console.log(i + ' Ganjil');
        }else{
            console.log(i + ' Genap');
        }
    }
}

oddEven(20);