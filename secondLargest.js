


function secondLargest(arr) {
let first = -Infinity;
let second = -Infinity; 

for(let num of arr) {
    if(num>first){
        second = first;
        first = num;
        } 
        else if (num > second && num !== first){
            second = num;
        }
}
return second === -Infinity ? null : second;

}

console.log(secondLargest([10,30,45,23,49,56]));