var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Institute = /** @class */ (function () {
    function Institute() {
    }
    return Institute;
}());
var Student5 = /** @class */ (function (_super) {
    __extends(Student5, _super);
    function Student5(name) {
        var _this = _super.call(this) || this;
        _this.name = name;
        return _this;
    }
    Student5.prototype.getInstitutionType = function () {
        console.log("College");
    };
    Student5.prototype.addStudent = function () {
        console.log(this.name + " was added to the College");
    };
    Student5.prototype.removeStudent = function () {
        console.log(this.name + " Was removed from th college");
    };
    return Student5;
}(Institute));
var s5 = new Student5("Jack");
s5.getInstitutionType();
s5.addStudent();
s5.removeStudent();
