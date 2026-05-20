// Implement curry(fn) such that all of these work for a function of fixed arity:

// Curry a function discount(price, percent) → cDiscount(100)(20) = 80

function discountCurry(fn){
    const arity = fn.length;

    return function curried(...args){
        if(args.length >= arity){
            return fn(...args);
        }
        else{
            return function(...nextArgs){
                return curried(...args, ...nextArgs);
            }
        }
    }
}

const discount = (a,b) => a - b;

let cDiscount = discountCurry(discount);

console.log(cDiscount(100, 20));
console.log(cDiscount(100)(20));