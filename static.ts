class Person{
  name:string;
  rollno:number;
  static clgname:string="XYZ"

  constructor(name:string,rollno:number){
    this.name=name;
    this.rollno=rollno;
  }
  displayyInfo():void{
    console.log("Name: "+this.name +" RollNo: "+this.rollno);
    
  }
  static display():void{
    console.log("College Name: "+Person.clgname);
    
  }
}
const p1=new Person("Pyz",12)

p1.displayyInfo();
Person.display();