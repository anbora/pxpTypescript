class ClassA {
    private a1: number = 1;
    protected afunc(): void {
        console.log(this.a1)
    }
}

class ClassB extends ClassA {
    private b1:number = 2;
    protected bfunc() {
        super.afunc()

    }

}