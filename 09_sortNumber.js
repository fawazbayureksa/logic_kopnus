function sortNumber(nums,target){
    let result='';

    for(let i=0;i <= nums.length - 1;i++){
        let parseStr= nums[i]?.toString();
        let arr = [...parseStr];

        for(j = 0;j <= arr.length - 1;j++ ){
            if(arr[j] == target){
                result+=nums[i] + ' ';
            }
        }

    }
    console.log(result);
}

let nums = [12,2,4,6,7,435,874,3,4,5,7,3,45,67,7,8,8,645,6,6,54,]
let target = 6;
sortNumber(nums,target)