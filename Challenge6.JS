function Challenge6(votes) {
    if (votes.length === 0) return "There is not vote yet";

    let count = { A: 0, B: 0, C: 0 };

    for (let v of votes) {
        if (count[v] !== undefined) count[v]++;
    }

    let max = Math.max(count.A, count.B, count.C);

    let winners = [];
    for (let key in count) {
        if (count[key] === max) winners.push(key);
    }

    if (winners.length === 1) {
        return winners[0] + " is the winner";
    }
    return winners.join(" and ") + " are both winners";
}
console.log(Challenge6(["A", "B", "A", "B", "C"])); 