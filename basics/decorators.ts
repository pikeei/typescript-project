function logger<T extends new (...args: any[])=>any>(target: T) {
    console.log('logger decorator called');
    console.log(target);

    return class extends target{
        constructor(...args:any[]){
            super(...args);
            console.log('constructor called')
            console.log(this);
        }
    }
}

function autobind(
    target: Function,
    context: ClassMethodDecoratorContext
) {
    console.log(target);
    console.log(context.name);
}

function fieldLogger(
    target: undefined,
    context: ClassFieldDecoratorContext
) {
    console.log("fieldLogger decorator called for property: " + String(context.name));

    return (initialValue: any) => {
        console.log(initialValue);
        return '';
    };
}

@logger 
class Person  {
    @fieldLogger
    name = 'Max';
    constructor(){
        this.greet = this.greet.bind(this);
    }
    @autobind
    greet(){
    console.log('hello i am '+ this.name);
}
}

const max = new Person();   
const greet = max.greet;
greet();