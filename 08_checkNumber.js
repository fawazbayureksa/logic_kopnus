function checkNumber(start,end,target){
    let result = '';
    for(i=start;i<= end;i++){
        if(i % target == 0){
            result+=i + ' ';
        }
    }
    console.log(result);
}

let start = 1;
let end = 100;
let target = 8;
checkNumber(start,end,target)