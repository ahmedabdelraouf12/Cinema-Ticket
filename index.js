/*11) Cinema Ticket
Cinema booking:
- Ticket price=100 EGP
- Student discount 15%
- 3D glasses +20 EGP

- Add 14% VAT
Example: Ticket 100 + Glasses 20=120 → Student -15% =102 → VAT=116.28 */

let ticketPrice = 100;
let glassesPrice=20

let student = confirm("Are you a student if yes you will get dis 15%?");

let numOfTicket = +prompt("Enter Number Of Ticket ");
let Glasses3D=  confirm("Are you want 3D Glasses?? ")
let basePrice = numOfTicket * ticketPrice;

if(Glasses3D){
  basePrice += numOfTicket * glassesPrice;
// console.log(`base Price : ${basePrice}`)


}
if (student) {
  basePrice *= 0.85;
}

console.log(`base Price : ${numOfTicket*ticketPrice}`)

let vat = basePrice * 0.14;
let totalPrice = basePrice + vat;


console.log(`base Price : ${basePrice}`)
console.log(`vat : ${vat}`)
console.log(`total Price : ${totalPrice}`)