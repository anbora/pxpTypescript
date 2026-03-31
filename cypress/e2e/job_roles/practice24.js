var func = function () { };
func();
var abc = function () {
    throw new Error("A");
};
var MyPrivateFunctionClass = /** @class */ (function () {
    function MyPrivateFunctionClass() {
        this.privateFunc();
    }
    MyPrivateFunctionClass.prototype.privateFunc = function () {
        console.log("From the private func");
    };
    return MyPrivateFunctionClass;
}());
var c = new MyPrivateFunctionClass();
