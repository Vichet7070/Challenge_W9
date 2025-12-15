function Challenge2(array) {
    let newArr = [];
    for (let i = array.length-1; i >= 0; i--) {
        newArr.push(array[i]);
    }
    return newArr;
}
console.log(Challenge2([1, 2, 3, 4, 5]));