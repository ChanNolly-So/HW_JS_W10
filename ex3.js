function challenge3(array) {
  
  let sum=0;
  for (let grade = 0; grade < array.length; grade++) {
    
    sum+= array[grade];
  }
   let average= sum / array.length;
  return average;
}
console.log(challenge3([85,90,78,92]));
console.log(challenge3([10,20,30]));
console.log(challenge3([]));