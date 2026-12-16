const projects=[];
const addProject= (project) =>{
    projects.push(project);
}
const getProjectById = (projectId) =>{
    return projects.find((project)=>project.id === projectId)
}
const removeProject = (projectId) =>{
    const remainingProject= projects.filter((project)=>project.id !== projectId);
    projects.splice(0,projects.length, ...remainingProject)
}
const saveProjects= ()=>{
    const data= JSON.stringify(projects);
    localStorage.setItem("projects",data);

}
const loadProjects = () => {
    const savedProjects = localStorage.getItem("projects");

    if (savedProjects === null) {
        return;
    }
    const projectsData= JSON.parse(savedProjects);
    projects.splice(0,0, ...projectsData);
};
export{projects,removeProject,getProjectById,addProject,saveProjects,loadProjects};
