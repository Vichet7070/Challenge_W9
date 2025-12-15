function Challenge5(text) {
    let words = text.trim().split(/\s+/);
    if (text.trim() === "") return 0;
    return words.length;
}
console.log(Challenge5("Hello world from JavaScript")); 