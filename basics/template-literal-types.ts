//Vanilla js

const userName = 'PK';

const greeting = `Hi there, ${userName} `

//TypeScript
type ReadPermissions = "no-read" | 'read'
type WritePermissions = "no-write" |'write'
type FilePermissions = `${ReadPermissions}-${WritePermissions}`

type DataFile = {
    data: string;
    permissions: FilePermissions
}
type DataFileEventsName = `${keyof DataFile}`

type DataFileEvents ={
    [Key in DataFileEventsName]: () => void
}