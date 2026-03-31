//palindrom or not
var rev;
function isPalindrom(pal) {
    rev = pal.split("").reverse().join("");
    return pal == rev;
}
console.log(isPalindrom("SYS"));
