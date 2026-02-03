
// create an object person & print all values
let person = {
    Fname:'tim',
    Lname:'Joe',
    gender:'male',
    age: 50,
    fullName: function(){

        console.log(this.Fname+this.Lname+this.age)
    }
}

console.log(person.fullName())
for(let key in person)
{

    console.log(person[key])
}