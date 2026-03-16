class Student{
  name:string;
  id:number;
  grade:string;
  address:string;

  constructor(name:string,id:number,grade:string,address:string){
    this.name=name;
    this.id=id;
    this.grade=grade;
    this.address=address;
  }

  displayInfo():void{
    console.log("Name: "+this.name +"Id: "+this.id +"Grade: "+this.grade +"Address: "+this.address);
    
  }
}

const stu = new Student("David",12,"A","Andheri")
stu.displayInfo();