// Problem-1
function totalFine( fare ) {
if(typeof fare !== "number" || fare <=0 ){
    return "Invalid"
}
    let fine = 0
    fine = fare + (fare*(20/100)) + 30;
   return fine;
}

let result = totalFine(  0)
console.log(result);
