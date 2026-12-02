

type Operations ={
   readonly add: (a: number, b: number)=> number;
   readonly subtract: (a: number, b: number)=>number;
}

type Results<T> ={
   readonly [Key in keyof T]?: number
}

let mathOperation: Operations ={
    add(a:number, b:number){
        return a+b;
    },
    subtract(a: number, b: number){
        return a-b;
    }
}

let mathResults: Results<Operations> ={
    add: mathOperation.add(5, 3),
    subtract: mathOperation.subtract(10,5)
}