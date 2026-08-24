const statement = require('../src/statement');
const fs=require('fs');

test('example statement', () => {
    const invoice = JSON.parse(fs.readFileSync('test/invoice.json', 'utf8'));
    const plays = JSON.parse(fs.readFileSync('test/plays.json', 'utf8'));
    expect(statement(invoice, plays)).toMatchSnapshot();
});

test('statement with new play types', () => {
    const invoice = JSON.parse(fs.readFileSync('test/invoice_new_plays.json', 'utf8'));
    const plays = JSON.parse(fs.readFileSync('test/new_plays.json', 'utf8'));
    expect(() => {statement(invoice, plays)}).toThrow(/unknown type/);
});

test('preserves exact output at pricing boundaries', () => {
    const invoice = {
        customer: 'Boundary Co',
        performances: [
            { playID: 'tragedy-30', audience: 30 },
            { playID: 'tragedy-31', audience: 31 },
            { playID: 'comedy-20', audience: 20 },
            { playID: 'comedy-21', audience: 21 }
        ]
    };
    const plays = {
        'tragedy-30': { name: 'Tragedy at 30', type: 'tragedy' },
        'tragedy-31': { name: 'Tragedy at 31', type: 'tragedy' },
        'comedy-20': { name: 'Comedy at 20', type: 'comedy' },
        'comedy-21': { name: 'Comedy at 21', type: 'comedy' }
    };

    expect(statement(invoice, plays)).toBe(
        'Statement for Boundary Co\n' +
        ' Tragedy at 30: $400.00 (30 seats)\n' +
        ' Tragedy at 31: $410.00 (31 seats)\n' +
        ' Comedy at 20: $360.00 (20 seats)\n' +
        ' Comedy at 21: $468.00 (21 seats)\n' +
        'Amount owed is $1,638.00\n' +
        'You earned 9 credits\n'
    );
});

test('preserves the exact unknown play type error', () => {
    const invoice = {
        customer: 'Boundary Co',
        performances: [{ playID: 'history', audience: 10 }]
    };
    const plays = {
        history: { name: 'Henry V', type: 'history' }
    };

    expect(() => statement(invoice, plays)).toThrow('unknown type: history');
});
