import { addProject , projects ,getProjectById, removeProject,saveProjects} from "./storage.js";
import { createProject } from "./project.js";
import { createTask } from "./task.js";
const projectList= document.querySelector("#projects-list");
const addProjectBtn= document.querySelector("#add-project-btn");
const taskDialog= document.querySelector("#task-dialog");
const taskForm= document.querySelector("#task-form");
let selectedProjectId= null;


const renderProject= ()=>{
    projectList.innerHTML="";

    projects.forEach((project)=>{
        const projectElement= document.createElement("div");
        projectElement.classList.add("project-element")
        projectElement.textContent= project.name;
        const deleteBtn= document.createElement("button");
        const addTaskBtn= document.createElement("button")
        addTaskBtn.textContent= "Add Task";
        addTaskBtn.classList.add("addtaskbtn");
        addTaskBtn.addEventListener("click",()=>{
            selectedProjectId = project.id;
            taskDialog.showModal();
        })
            project.tasks.forEach((task)=>{
                const taskElement= document.createElement("div");
                taskElement.textContent= task.title
                projectElement.appendChild(taskElement)
           })
        deleteBtn.classList.add("deletebtn");
        deleteBtn.textContent= "remove"
        deleteBtn.addEventListener("click",()=>{
            removeProject(project.id);
            saveProjects();
            renderProject();
        })
        projectElement.appendChild(addTaskBtn)
        projectElement.appendChild(deleteBtn)
        projectList.appendChild(projectElement);
    })
}


addProjectBtn.addEventListener("click",(event)=>{
    event.preventDefault();
    const projectName= prompt("Enter the Project Name:");
    if (projectName === null || projectName.trim() === "") {
        alert("Please enter a project name");
        return;
    }
    const project= createProject(projectName);
    addProject(project);
    saveProjects();
    renderProject();
});


taskForm.addEventListener("submit",(event)=>{
    event.preventDefault();

    const taskName= document.querySelector("#task-name").value;
    const taskDescription= document.querySelector("#task-description").value;
    const taskDate= document.querySelector("#task-date").value;
    const taskPriority= document.querySelector("#priority").value;
    if(taskName.trim() === ""){
        alert("Enter the title");
        return;
    }
        const selectedProject= getProjectById(selectedProjectId);
    const taskCreation = createTask(taskName,taskDescription,taskDate,taskPriority);
    selectedProject.addTaskToProject(taskCreation);
    saveProjects();
    renderProject();    
    taskDialog.close();
    taskForm.reset();
    
})



export {addProjectBtn};
export {renderProject};
export {projectList};