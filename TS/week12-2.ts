class Employee {

    public empId:string;
    private name:string;
    private lastName:string;
    private postion:string;
    private salary:number;

    constructor(empId:string, name:string, lastName:string, postion:string, salary:number) {
        this.empId = empId;
        this.name = name;
        this.lastName = lastName;
        this.postion = postion;
        this.salary = salary;
    }

    public bonus(months:number): number {
        return this.salary*months;
    }
}

let emp1 = new Employee("E001", "Robert", "Lee", "Engineer", 45000);
console.log(emp1.empId + " bonus is "+emp1.bonus(3.5));

interface Task{
    title: string;
    dueDate: Date;
    completed: boolean;
}

let t1:Task = {
    title: "Buy groceries",
    dueDate: new Date("2025-03-28"),
    completed: false
};

console.log(t1);