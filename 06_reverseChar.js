function reverseChar(value){
    let result = '';
    const arr = [...value]; 
    for(i=arr.length - 1;i >= 0;i--){
        result+=arr[i];
    }
    console.log(result);
}   

let value = 'Hello';
// let value = 'Testimoni';
// let value = 'Hello';
// let value = 'Hello';

reverseChar(value);