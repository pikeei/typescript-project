//Project Type
enum ProjectStatus  {
    Active, 
    Finished}
class Project {
    constructor(public id: string, public title: string, public description: string, public people: number, public status: ProjectStatus ){

    }
}
//Project State Management
type Listener = (items:Project[]) => void;
class ProjectsState { 
    private listeners: Listener[] = [];
    private projects: Project[] = [];
    private static instance: ProjectsState 
    private constructor(){

    }
    static getInstance (){
        if (this.instance){
            return this.instance;
        }
        this.instance = new ProjectsState();
        return this.instance
    }
    addListener(listenerFn: Listener){
        this.listeners.push(listenerFn);
    }
    addProject(title: string, description: string, numberOfPeople: number){
        const newProject = new Project(
            Math.random.toString(), 
            title, 
            description, 
            numberOfPeople, 
            ProjectStatus.Active)
        this.projects.push(newProject)
        for (const listenerFn of this.listeners){
            listenerFn(this.projects.slice());
        }
    }
}
const projectState = ProjectsState.getInstance();


//Validation to check user input
interface Validatable {
     value: string | number;
     required: boolean;
     minLength?: number;
     maxLength?: number;
     min?: number;
     max?: number;
}
function validate(validateableInput: Validatable){
    let isValid = true;
    if (validateableInput.required){
        isValid = isValid && validateableInput.value.toString().trim().length !== 0;
    }
    if (validateableInput.minLength && typeof validateableInput.value==='string'){
        isValid = isValid && validateableInput.value.length >= validateableInput.minLength;
    }
        if (validateableInput.maxLength && typeof validateableInput.value==='string'){
        isValid = isValid && validateableInput.value.length <= validateableInput.maxLength;
    }
    if (validateableInput.min!=null && typeof validateableInput.value==='number'){
        isValid = isValid && validateableInput.value >= validateableInput.min;
    }
    if (validateableInput.max!=null && typeof validateableInput.value==='number'){
        isValid = isValid && validateableInput.value <= validateableInput.max;
    }
    return isValid;
}
//Autobind decorator
function autobind(target: any, methodName: string, descriptor: PropertyDescriptor){
    const originalMethod = descriptor.value;
    const adjDescriptor: PropertyDescriptor = {
        configurable: true,
        get(){
            const boundFn = originalMethod.bind(this);
            return boundFn;
        }
    };
    return adjDescriptor; 
}

//Base Class
class Component<T extends HTMLElement, U extends HTMLElement> {
    templateElement: HTMLTemplateElement;
    hostElement: T;        
    element: U;    
    
    constructor(
        templateId: string, 
        hostElementId: string, 
        insertAtStart: boolean, newElementId?: string | undefined, ){
        this.templateElement= document.getElementById('project-list')! as HTMLTemplateElement;
        this.hostElement= document.getElementById(hostElementId)! as T;     
        this.assignedProjects =[];
        const importedNode = document.importNode(this.templateElement.content,true);
        this.element= importedNode.firstElementChild as U;
        if (newElementId){
            this.element.id= newElementId;  
        }
        this.attached(insertAtStart);
    }       
    private attached(insertAtBeginning){
    this.hostElement.insertAdjacentElement('beforeend',this.element);
   }
}
class ProjectList {
    templateElement: HTMLTemplateElement;
    hostElement: HTMLDivElement;        
    element: HTMLElement;
    assignedProjects: Project[];
   constructor(private type: 'active' | 'finished'){
        this.templateElement= document.getElementById('project-list')! as HTMLTemplateElement;
        this.hostElement= document.getElementById('app')! as HTMLDivElement;
        this.assignedProjects =[];
        const importedNode = document.importNode(this.templateElement.content,true);
        this.element= importedNode.firstElementChild as HTMLElement;
        this.element.id=`${this.type}-projects`;
            projectState.addListener((projects: Project[])=>{
                const relevantProjects = projects.filter(prj => {
                    if (this.type==='active'){
                        return prj.status=== ProjectStatus.Active;
                    }
                     return prj.status=== ProjectStatus.Finished;
                });
                this.assignedProjects = relevantProjects;
                this.renderProject();
            });
        this.attached();
        this.renderContent();
   }

   private renderProject(){
        const listEl = document.getElementById(`${this.type}-project-list`)! as HTMLUListElement
        listEl.innerHTML='';
        for (const prjItem of this.assignedProjects){
            const listItem = document.createElement('li')
            listItem.textContent = prjItem.title
            listEl?.appendChild(listItem)
        }
   }

   private renderContent(){
    const listId =`${this.type}-project-list`;
    this.element.querySelector('ul')!.id=listId
    this.element.querySelector('h2')!.textContent=this.type.toUpperCase()+' PROJECTS';

   }
   private attached(){

    this.hostElement.insertAdjacentElement('beforeend',this.element);
   }
}
class ProjectInput{
    templateElement: HTMLTemplateElement;
    hostElement: HTMLDivElement;
    element: HTMLFormElement;
    titleInputElement: HTMLInputElement;
    descriptionInputElement: HTMLInputElement;
    peopleInputElement: HTMLInputElement;
    constructor(){
        this.templateElement= document.getElementById('project-input')! as HTMLTemplateElement;
        this.hostElement= document.getElementById('app')! as HTMLDivElement;

        const importedNode = document.importNode(this.templateElement.content,true);
        this.element= importedNode.firstElementChild as HTMLFormElement;
        this.element.id='user-input';
        this.titleInputElement = this.element.querySelector('#title') as HTMLInputElement;
        this.descriptionInputElement = this.element.querySelector('#description') as HTMLInputElement;
        this.peopleInputElement = this.element.querySelector('#people') as HTMLInputElement;
        this.configure();
        this.attach();
    }   
    private gatherUserInput():[string,string,number]|void{
        const enteredTitle = this.titleInputElement.value;
        const enteredDescription = this.descriptionInputElement.value;
        const enteredPeople = this.peopleInputElement.value;

        const titleValidatable: Validatable = {
            value:enteredTitle,
            required: true
        }
        const descriptionValidatable: Validatable = {
            value:enteredDescription,
            required: true,
            minLength: 5
        }
        const peopleValidatable: Validatable = {
            value:enteredPeople,
            required: true,
            min:1
        }

        if(
            !validate(titleValidatable) || 
            !validate(descriptionValidatable) || 
            !validate(peopleValidatable)){
            alert('Invalid Input, Please try again');
            return 
        }
        else{
            return [enteredTitle,enteredDescription,+enteredPeople];
        }
    }
    private clearInput(){
        this.titleInputElement.value='';
        this.descriptionInputElement.value='';
        this.peopleInputElement.value='';
    }
    private attach(){
        this.hostElement.insertAdjacentElement('afterbegin',this.element);
    }
    @autobind
    private submitHandler(event: Event){
        event.preventDefault();
        const userInput = this.gatherUserInput();
        if (Array.isArray(userInput)){
            const [title, desc, people] = userInput;
            console.log(title, desc, people);
            projectState.addProject(title,desc,people)
        this.clearInput();
        }
    }
    private configure(){
        this.element.addEventListener('submit',this.submitHandler);
    }
}
const prjInput = new ProjectInput();
const activePrjList = new ProjectList('active');
const finishedPrjList = new ProjectList('finished');
