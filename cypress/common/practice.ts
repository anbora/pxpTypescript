let test123: string = 'typescript';

let names: string[] = ['efe','efef','tgtg']

let empNames: Array<string> = ['fguewrf','hjfbrhj','hjj']

let empNamesId: Array<any> = [234,'hjfbrhj','hjj']

let values: (string | number)[] = ['yefjhw', 784]

for(let i=0;i < empNames.length; i++){
    console.log(empNames[i])
}


let data: [string, number][] = [['nav',445], ['ani',889]]
data.push(["ravi",3636])
console.log(data)

//named func
function calllNum(a:number,b:number): number{
    let total:number = a+b;
    return total

}

let result:number = calllNum(10,15)

//anonymous func
let x =function(a:number,b: number){
    console.log('hfhsd')
}
console.log(x(5,6))

//arrow function

let info = ()=>{
    console.log('hefwev')
}

let add = (a:number, b:number): number=>{ return a+b}