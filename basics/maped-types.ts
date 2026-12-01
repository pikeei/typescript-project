

type Operations ={
    add: (a: number, b: number)=> number;
    subtract: (a: number, b: number)=>number;
}

type Results<T> ={
    [Key in keyof T]: number
}

let mathOperation: Operations ={
    add(a:number, b:number){
        return a+b;
    },
    substract(a: number, b: number){
        return a-b;
    }
}

let mathResults: Results<Operations> ={
    add: mathOperation.add(2,3),
    subtract: mathOperation.subtract(5,2)
}