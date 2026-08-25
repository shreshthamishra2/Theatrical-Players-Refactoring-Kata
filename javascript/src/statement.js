const formatAsUSD = new Intl.NumberFormat("en-US",
    { style: "currency", currency: "USD",
        minimumFractionDigits: 2 }).format;

function amountForTragedy (audience) {
    let amount = 40000;
    if (audience > 30) {
        amount += 1000 * (audience - 30);
    }
    return amount;
}

function amountForComedy (audience) {
    let amount = 30000;
    if (audience > 20) {
        amount += 10000 + 500 * (audience - 20);
    }
    amount += 300 * audience;
    return amount;
}

function amountFor (play, performance) {
    switch (play.type) {
        case "tragedy":
            return amountForTragedy(performance.audience);
        case "comedy":
            return amountForComedy(performance.audience);
        default:
            throw new Error(`unknown type: ${play.type}`);
    }
}

function volumeCreditsFor (play, performance) {
    let credits = Math.max(performance.audience - 30, 0);
    if ("comedy" === play.type) credits += Math.floor(performance.audience / 5);
    return credits;
}

function performanceLine (play, performance, amount) {
    return ` ${play.name}: ${formatAsUSD(amount / 100)} (${performance.audience} seats)\n`;
}

function statement (invoice, plays) {
    let totalAmount = 0;
    let volumeCredits = 0;
    let result = `Statement for ${invoice.customer}\n`;

    for (let performance of invoice.performances) {
        const play = plays[performance.playID];
        const amount = amountFor(play, performance);
        volumeCredits += volumeCreditsFor(play, performance);
        result += performanceLine(play, performance, amount);
        totalAmount += amount;
    }

    result += `Amount owed is ${formatAsUSD(totalAmount / 100)}\n`;
    result += `You earned ${volumeCredits} credits\n`;
    return result;
}

module.exports = statement;
