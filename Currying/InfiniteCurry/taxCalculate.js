// Infinite Curry - multiple items ka total tax
// cartTax("India")("Karnataka")(1000)(500)(200)()  // tax on all items
// Sample tax rates


import fs from 'fs';

const taxRates = JSON.parse(fs.readFileSync('taxRate.json', 'utf-8'))

// Infinite Curry - multiple items ka total tax
function taxCalculator(fn){

    return function curried(...args){

        return function(...nextargs){

            // Final empty call ()
            if (nextargs.length === 0) {
                
                const country = args[0];
                const state = args[1];
                const prices = args.slice(2);

                // Sum tax for all prices
                return prices.reduce((total, price) => {
                    return total + fn(country, state, price);
                }, 0);
            }

            return curried(...args, ...nextargs);
        }
    }
}


const tacCalu = (country, state, price) => {

    const countryRates = taxRates[country.toLowerCase()];

    if (!countryRates) {
        console.log("Country not found!");
        return 0;
    }

    const rate = countryRates[state.toLowerCase()];

    if (!rate) {
        console.log("State not found!");
        return 0;
    }

    return (price * rate) / 100;   // return NUMBER, not string
};


const cTaxCalu = taxCalculator(tacCalu);

console.log(cTaxCalu("India")("Karnataka")(1000)());  
console.log(cTaxCalu("Usa")("California")(1000)(500)());  
console.log(cTaxCalu("India")("london")(1000)());  
console.log(cTaxCalu("India")("Karnataka")(1000)(500)(200)());  
