const userName = 'PK';

console.log(typeof userName);

type Username = typeof userName;

const settings = {
    difficulty: 'easy',
    minLevel: 10,
    didStart: false,
    players:['PK', 'PK1']
}

type Settings = typeof settings;

function loadData(settings: Settings){
    console.log(typeof settings);
}

loadData(settings);
