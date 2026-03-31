//palindrom or not

let rev: any;
function isPalindrom(pal: string):boolean {
  rev= pal.split("").reverse().join("");
  return pal == rev
}


console.log(isPalindrom("SYS"))