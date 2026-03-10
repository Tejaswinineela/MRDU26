function greet(){
    console.log("hello");
}
greet()

function greet(name){
    console.log(`hello ${name}`);
}
greet("teju")

function add(a,b){
    return a+b
}
const result=add(4,5)
console.log(result);

function add(...args){
    console.log(args);
}
add(4,5,6)

function add(){
    console.log(arguments);
}
add(4,5,6)

(function greet(){
    console.log("hello");
})()