//example 1 of constructor
let a={
    name:"poo",
    age:19,
};
function Person(){
    this.name="poo";
}
let b=new Person();
console.log(b);

//example 2 of constructor
let c={
    name:"poo",
    age:19,
}
function User(c){
    this.name=c;
}
let d=new User("rahul");
let e=new User("sonu");
console.log(d);
console.log(e); 