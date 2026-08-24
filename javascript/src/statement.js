function amountFor (performance, play) {
    let result = 0;

    switch (play.type) {
        case "tragedy":
            result = 40000;
            if (performance.audience > 30) {
                result += 1000 * (performance.audience - 30);
            }
            break;
        case "comedy":
            result = 30000;
            if (performance.audience > 20) {
                result += 10000 + 500 * (performance.audience - 20);
            }
            result += 300 * performance.audience;
            break;
        default:
            throw new Error(`unknown type: ${play.type}`);
    }

    return result;
}

function volumeCreditsFor (performance, play) {
    let result = Math.max(performance.audience - 30, 0);
    if ("comedy" === play.type) {
        result += Math.floor(performance.audience / 5);
    }
    return result;
}

function usd (amountInCents) {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: 2
    }).format(amountInCents / 100);
}

function playFor (performance, plays) {
    return plays[performance.playID];
}

function performanceLine (performance, play, amount) {
    return ` ${play.name}: ${usd(amount)} (${performance.audience} seats)\n`;
}

function statement (invoice, plays) {
    let totalAmount = 0;
    let volumeCredits = 0;
    let result = `Statement for ${invoice.customer}\n`;

    for (const performance of invoice.performances) {
        const play = playFor(performance, plays);
        const amount = amountFor(performance, play);
        volumeCredits += volumeCreditsFor(performance, play);
        result += performanceLine(performance, play, amount);
        totalAmount += amount;
    }
    result += `Amount owed is ${usd(totalAmount)}\n`;
    result += `You earned ${volumeCredits} credits\n`;
    return result;
}

module.exports = statement;
