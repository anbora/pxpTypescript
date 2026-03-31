const func = function(){}
func()

let abc = () => {
    throw new Error("A")
}

class MyPrivateFunctionClass {
    constructor() {
        this.privateFunc();
    }

    private privateFunc(): void {
        console.log("From the private func")
    }
}

const c = new MyPrivateFunctionClass()