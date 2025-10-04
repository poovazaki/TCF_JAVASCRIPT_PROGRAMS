class User {
    name="poo";
    age=19;
    salary=25000;
    display(){
        console.log(this.name);
        console.log(this.age);
        console.log(this.salary);
    }

}
let user1=new User();
user1.display();