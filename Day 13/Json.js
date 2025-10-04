//object to string
let user={
    name:"pooja",
    age:19,
    salary:25000,
};
console.log(JSON.stringify(user));

//string to object
let data='{"name":"pooja","age":19,"salary":25000}';
console.log(JSON.parse(data));
