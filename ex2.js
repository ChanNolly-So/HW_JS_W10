function challenge2(array) {
    let result = '';
    // Your code
    for (let i = array.length-1; i >=0; i--) {
       
        result+= array[i];
        if (i != 0) {
            result += ','
        }
        
    }
    return result;
}
console.log(challenge2([14,15,16,20]));
console.log(challenge2([5,4,3,2,1]));
console.log(challenge2([]));