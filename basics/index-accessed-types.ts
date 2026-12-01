const appUser = {
    name: 'Max',
    age: 32,  
    permissions:[{
        id: 'p1',
        title:'Admin',
        description:'Admin access'
    }]
}

//type AppUser = typeof appUser;
type AppUser ={
    name: string,
    age: number,
    permissions:{
        id: string,
        title: string,
        description: string
    }[]
}

type Perms = AppUser['permissions'];
type Perm = Perms[number]
//returns the type of the array element
type Names = string[]
type Name = Names[number]