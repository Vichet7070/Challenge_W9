function Challenge3(array) {
    if (array.length === 0) return 0;

    let sum = 0;
    for (let i = 0; i < array.length; i++) {
        sum += array[i];
    }
    return sum / array.length;
}
console.log(Challenge3([85, 90, 78, 92]));