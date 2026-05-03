interface Task {
    title: string;
    dueDate: Date;
    completed: boolean;
}

function markAsDone(tsk: Task) {
    tsk.completed = true;
}

let taskList: Task[] = [
    {title: "Buy groceries", dueDate: new Date("2025-03-28"),completed: false},
    {title: "Finish project report", dueDate: new Date("2025-03-30"), completed: false}
];

markAsDone(taskList[1]);
taskList.forEach(task => {
    console.log(`${task.title} - Due: ${task.dueDate.toDateString()} - Completed: ${task.completed}`);
});