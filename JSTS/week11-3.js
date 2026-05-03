let tasks = [];

tasks.push("Buy groceries");
tasks.push("Make doctor appointment");
tasks.push("Finish homework");

console.log("To-Do List:")
for (let i in tasks) {
    console.log("- " + tasks[i]);
}

tasks.splice(1,1);

console.log("Updated To-Do List:")
for (let t in tasks) {
    console.log("- " + tasks[t]);
}