var Person = /** @class */ (function () {
    function Person(name, rollno) {
        this.name = name;
        this.rollno = rollno;
    }
    Person.prototype.displayyInfo = function () {
        console.log("Name: " + this.name + " RollNo: " + this.rollno);
    };
    Person.display = function () {
        console.log("College Name: " + Person.clgname);
    };
    Person.clgname = "XYZ";
    return Person;
}());
var p1 = new Person("Pyz", 12);
p1.displayyInfo();
Person.display();
