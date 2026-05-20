// Implement curry(fn) such that all of these work for a function of fixed arity:

function addCurry(fn){
    const arity = fn.length;

    return function curried(...args){
        if(args.length >= arity){
            return fn(...args);
        }
        else{
            return function(...nextArgs){
                return curried(...args,...nextArgs);
            }
        }
    }
}

/*

add => (1)(2)(3)
-> [1,2,3]--> 3
rturn -> (1,2,3) -> 1 + 2 + 3 -> 6

else -> console.log(cAdd(1)(2,3));

--> [1] [2,3]
(1)(2,3) -> 6

*/
const add = (a,b,c) => a + b + c;

const cAdd = addCurry(add);


console.log(cAdd(1)(2)(3));
console.log(cAdd(1,2,3));
console.log(cAdd(1,2)(3));
console.log(cAdd(1)(2,3));





// add(a, b, c) → cAdd(1)(2)(3) = 6


