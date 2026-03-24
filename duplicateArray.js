function Duplicate(arr) {
let count = {}
let result = [];

for(let num of arr){
    count[num] = (count[num] || 0 ) + 1 ;

    if(count[num] === 2) {
        result.push(num)
    }
}
return result

}

console.log(Duplicate([23,45,5,6,5,6,23]));