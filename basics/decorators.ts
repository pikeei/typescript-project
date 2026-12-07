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

function autobind(target: object, propertyKey: string | symbol, descriptor: PropertyDescriptor){
    console.log(target);    
}

@logger
class Person  {
    name = 'Max';
    @autobind
    greet(){
    console.log('hello i am '+ this.name);
}
}

const max = new Person();   
const julie = new Person();
