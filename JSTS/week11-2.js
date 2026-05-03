let tasks = [];
// Add to do tasks
tasks.push("Buy groceries");
tasks.push("Make doctor appointment");
tasks.push("Finish homework");

console.log(tasks)

tasks.splice(1, 1, "New Tasks") // remove 1 element at index 1 and add "New Tasks"
console.log("Updated Tasks: ") // access by indes with in
tasks.forEach((task, index) => {
    console.log("Task: " + task + " at " + index);
})

/*
tasks.splice(1, 1, "New Tasks")
console.log("Updated Tasks: ") // access by indes with in 
for (let i in tasks) {
    console.log("- " + tasks[i]);
}

console.log("UPDATED Tasks members:") // access to member with of
for (let t of tasks ){
    console.log("- " + t)
}*/

function sortAndDisplay(target, isAsc) {
    if(Array.isArray(target)) {
        if(isAsc)
            target.sort();
        else
            target.sort().reverse();

        for(let i in target) {
            console.log("- " + tasks[i]);
        }
    }
    else console.log("Target not an array");
}
