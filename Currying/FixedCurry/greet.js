// Implement curry(fn) such that all of these work for a function of fixed arity:


// Curry a function greet(greeting, name) → cGreet("Hello")("Shobhit") = "Hello Shobhit"


function greetCurry(fn){
    let arity = fn.length;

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

const greet = (greeting, name) => `${greeting} sir, My name is ${name}`;

const cGreet = greetCurry(greet);

console.log(cGreet("Hello", "Shobhit"));
console.log(cGreet("Hello") ("Shobhit"));
