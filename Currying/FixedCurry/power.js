// Implement curry(fn) such that all of these work for a function of fixed arity:

function powerCurry(fn) {
    let arity = fn.length;

    return function curried(...args) {
        if (args.length >= arity) {
            return fn(...args);
        }
        else {
            return function (...nextArgs) {
                return curried(...args, ...nextArgs);
            }
        }
    }
}

const power = (a, b) => a ** b;

const cPower = powerCurry(power);

console.log(cPower(2, 3));
console.log(cPower(2)(10));

