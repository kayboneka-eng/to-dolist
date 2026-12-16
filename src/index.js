import "./style.css";
import { createTask } from "./task.js";
import { createProject } from "./project.js";
import { addProject , projects ,getProjectById, removeProject,loadProjects} from "./storage.js";
import { projectList, renderProject,addProjectBtn } from "./dom.js";
loadProjects();
renderProject();
