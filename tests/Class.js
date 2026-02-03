
// create a class person & print all values
class Person  {
    Fname ='tim'
    Lname='joe'
    age = 25
    location = 'Dubai'
    //getter
    get location(){
        return 'canada'
    }


constructor(Fname,Lname)
{
    this.Fname = Fname
    this.Lname = Lname
}

fullName() {
    console.log(this.Fname+this.Lname)
}

}
let p1 = new Person('Ramesh',' joe')
console.log(p1.Fname)
console.log(p1.age)
console.log(p1.location)
console.log(p1.fullName())



