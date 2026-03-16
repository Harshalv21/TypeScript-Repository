abstract class Institute{
  abstract getInstitutionType():void;
}

interface Management{
  addStudent():void;
  removeStudent():void;
}

class Student5 extends Institute implements Management{
  
  name:string;

  constructor(name:string){
    super();
    this.name=name;
  }
  
  getInstitutionType(): void {
    console.log("College");
    
  }
  addStudent(): void {
    console.log(this.name+" was added to the College");
    
  }
  removeStudent(): void {
    console.log(this.name+" Was removed from th college");
    
  }
}

const s5=new Student5("Jack")
s5.getInstitutionType();
s5.addStudent();
s5.removeStudent();