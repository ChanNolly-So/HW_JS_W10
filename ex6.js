function challenge6(text) {
    let count1=0;
    let count2=0;
    let count3=0;
    let winner='';

    for (let i = 0; i < text.length; i++) {
        if (text[i]=='A') {
            count1++;
        } else if (text[i]=='B') {
            count2++;
        } else if (text[i]=='C'){
            count3++;
        }
        
    }
     if (count1 == 0 && count2 == 0 && count3 == 0) {
        return 'There is not vote yet';
    }
    
    if (count1 == count2 && count1 == count3) {
        return 'A, B and C are all winners';
    }
    if (count1 == count2 && count1 > count3) {
        return 'A and B are both winners';
    }
    if (count1 == count3 && count1 > count2) {
        return 'A and C are both winners';
    }
    if (count2 == count3 && count2 > count1) {
        return 'B and C are both winners';
    }
    
    if (count1 > count2 && count1 > count3) {
        return 'A is the winner';
    }
    if (count2 > count1 && count2 > count3) {
        return 'B is the winner';
    }
    if (count3 > count1 && count3 > count2) {
         return 'C is the winner';
    }
}
console.log(challenge6( ['A','B','A','C','A']));
console.log(challenge6(['A','B','B','C','A']));
console.log(challenge6([]));