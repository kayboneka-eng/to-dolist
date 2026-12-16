const createTask= (title,description , dueDate,priority= "Low" )=>{
    return {
        id: crypto.randomUUID(),
        title,
        description,
        dueDate,
        priority,
        completed: false,
        toogleCompletion(){
            this.completed= !this.completed
    }
    };


};
export {createTask};