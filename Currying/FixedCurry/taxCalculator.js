//  In every e-commerce company, tax is calculated based on country → state → product type.


/*

// Fixed Curry - 3 fixed args
calculateTax(country)(state)(price)

// Example:
calculateTax("India")("Karnataka")(1000)  // 180 (18% GST)
calculateTax("India")("Maharashtra")(1000) // 180 (18% GST)
calculateTax("USA")("California")(1000)    // 72.5 (7.25% tax)


*/

import fs from 'fs';

const taxRates = JSON.parse(fs.readFileSync('taxRate.json', 'utf-8'))


function taxCalculator(fn){

    const arity = fn.length;

    return function curried(...args){

        if(args.length >= arity){
            return fn(...args);
        }
        else{
            return function(...nextargs){
                return curried(...args, ...nextargs);
            }
        }
    }
}

const tacCalu = ((country, state, price)  => {

    const countryRates = taxRates[country.toLowerCase()];

    if(!countryRates){
        return `Country not found!`;
    } 
    
    const rate = countryRates[state.toLowerCase()];
    if(!rate){
        return `State not found`;
    }

    let tax = (price * rate) / 100;

    return `${country} ${state} Tax : ${tax}`

})

const cTaxCalu = taxCalculator(tacCalu);

console.log(cTaxCalu("India")("Karnataka")(1000)); 
console.log(cTaxCalu("Usa")("California")(1000)); 
console.log(cTaxCalu("India")("london")(1000));