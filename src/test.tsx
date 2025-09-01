type Point = { x: number; y: number }; 
type PointArray = Point[] & { dist(): number };

let points: (PointArray) = [
  { x: 0, y: 0 }, 
  { x: 3, y: 4 }
] as PointArray;
let toples: (number)[] = [1,2,3,4,5];

points.dist = function(){
  let p1 = this[0];
  let p2 = this[1];
  let a = p2.x - p1.x;
  let b = p2.y - p1.y;
  this[2] = { x: 10, y:20 };
  return Math.sqrt(a*a + b*b)
}
function sum(points:number[]):number {
  let sum = 0;
  for(let x of points) {
    sum += x;
  }
  return sum;
}
function factor(n:number):number {
  let sero = 1;
  while(n > 1) {
    sero *= n;
    n--;
  }
  return sero;
}
function factor2(n:number):number {
  let i, a = 1;
  for(i=2 ; i <= n ; i++ )
    a *= i;
  return i;
}
console.log(toples);
console.log(points);
console.log(points.dist());
console.log(sum(toples));
console.log(factor(4));
console.log(factor2(4));
console.log(Math.sqrt(10E1));
//Modulus
function biCert(n:number):number[] {
  let sum: number[] = [];
  while (n > 0 ){
    let sisa = n%2;
    n = Math.floor(n/2);
    sum.push(sisa);
  }
  return sum.reverse();
}
//Back to angka
function biNum(n:number[]):number {
  n = n.reverse();
  let hasil = 0;
  n.forEach((value, index) => {
    hasil += value * Math.pow(2, index);
  })
  return hasil;
}

let fs = Math.abs(10E-1);
let gs = Math.max(20,10,1);
let hs = Math.min(20,90,30-9);
console.log(biCert(20),biNum(biCert(20)),fs,gs,hs)
console.log(Math.log10(100))