let emp1 = {
    empId: "e001",
    name: "Robert",
    lastName: "Lee",
    position: "Engineer",
    salary: 45000
};

function employee(empId, name, lastName, position, salary) {
    this.empId = empId;
    this.name = name;
    this.lastName = lastName;
    this.position = position;
    this.salary = salary;

    this.bonus = function(months) {
        return this.salary * months;
    };
}

class Employee {
    constructor(empId, name, lastName, position, salary) {
        this.empId = empId;
        this.name = name;
        this.lastName = lastName;
        this.position = position;
        this.salary = salary;
    }
    //Method
    bonus(months) {
        return this.salary*months;
    }
}

class TodoTask {
    constructor(title, dueDate) {
        this.title = title;
        this.dueDate = dueDate;
        this.complete = false;
    }

    markAsDone() {
        this.complete = true;
    }

    getInfo() {
        return this.title + " - Due: " + this.dueDate + " -  " + (this.complete? 'Done':'Pending')  
    }
}

const t1 = new TodoTask("Buy Groceries", "2026-03-20")
const t2 = new TodoTask("Visit Dentist", "2026-03-25")
console.log(t1.getInfo())
t2.markAsDone();
console.log(t2.getInfo())   
