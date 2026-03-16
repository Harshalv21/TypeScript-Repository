var Student = /** @class */ (function () {
    function Student(name, id, grade, address) {
        this.name = name;
        this.id = id;
        this.grade = grade;
        this.address = address;
    }
    Student.prototype.displayInfo = function () {
        console.log("Name: " + this.name + "Id: " + this.id + "Grade: " + this.grade + "Address: " + this.address);
    };
    return Student;
}());
var stu = new Student("David", 12, "A", "Andheri");
stu.displayInfo();
