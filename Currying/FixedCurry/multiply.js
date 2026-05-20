// Implement curry(fn) such that all of these work for a function of fixed arity:


function multiplyCurry(fn){
    const arity = fn.length;

    return function curried(...args){
        if(args.length >= arity){
            return fn(...args)
        }
        else{
            return function(...nextArgs){
                return curried(...args,...nextArgs);
            }
        }
    }
}

const multiple = (a,b,c) => a * b * c;

const cMutiply = multiplyCurry(multiple);


console.log(cMutiply(2)(2)(3));
console.log(cMutiply(2,2,3));
console.log(cMutiply(2,2)(3));
console.log(cMutiply(2)(2,3));

