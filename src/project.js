
const createProject= (name)=>{
    return{
        id: crypto.randomUUID(),
        name,
        tasks :[],
        addTaskToProject(task){
            this.tasks.push(task)
},
        removeTaskFromProject(taskID){
            this.tasks=this.tasks.filter((task)=>task.id !== taskID)
        }
    }
}

export {createProject};