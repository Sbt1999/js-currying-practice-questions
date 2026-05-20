/**

6 — curry
Implement curry(fn) such that all of these work for a function of fixed arity:
*/


function curry(fn){

    const arity = fn.length;

    return function curried(...args){

        if(args.length >= arity){
            return fn(...args);
        }
        else{
            return function (...nextArgs){
                return curried(...args, ...nextArgs);
            }
        }
    }

}


const sum = (a, b, c) => a + b + c;

const cSum = curry(sum);


console.log(cSum(1)(2)(3));   // 6
console.log(cSum(1, 2)(3));   // 6
console.log(cSum(1)(2, 3));   // 6
console.log(cSum(1, 2, 3));   // 6


// const multiply = (a,b) => a * b;
// const cSume = curry(multiply);
// console.log(cSume(2,5));  
/*

Simple rule:

Position                                 Name                           Kaam
-------------------------------------------------------------------------------------------

Functionparameter function(...args)      REST                        Values → Array

Functioncall fn(...args)                SPREAD                        Array → Values


// Parameter me = REST, Call me = SPREAD! 

*/

