type User = {
    name: string,
    age: number
}

type UserKeys = keyof User;

let validKey: UserKeys;

validKey = 'name'; 
validKey = 'age';

function getProp<T extends object, K extends keyof T> (obj: T, key:K){
    const val = obj[key];
    if (val=== undefined || val === null) {
        throw new Error('Accessing undefined or null value')
    }
    return val;
}

const user = {
    name:'Max',
    age: 32
};

const data ={
    id:1,
    isStored: false,
    values:[1,2,3]
}


const val = getProp(user,'name');
const isStored = getProp(data, 'isStored');