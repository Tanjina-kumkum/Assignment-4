// Problem-1
function totalFine( fare ) {
if(typeof fare !== "number" || fare <=0 ){
    return "Invalid"
}
    let fine = 0
    fine = fare + (fare*(20/100)) + 30;
   return fine;
}


// Problem-2
function  onlyCharacter( str ) {
  if( typeof str !== "string"){
    return "Invalid"
  }
let character = str.split(" ").join("");
let upperCasecharacter = character.toUpperCase()
  return  upperCasecharacter ;
}

// problem-3

function  bestTeam( player1, player2 ) {
    if(typeof player1 !== "object" || typeof player2 !== "object" ){
        return "Invalid"
    }

 let total1 =0;
 let total2 =0

  total1 = player1.foul + player1.cardY + player1.cardR
    total2 = player2.foul + player2.cardY + player2.cardR
    if(total1<total2){
        return player1.name
    }
    if(total2<total1){
        return player2.name
    }
  return "Tie"  
}

// problem-4
function  isSame(arr1 , arr2 ) {
    if(Array.isArray(arr1) !== true || Array.isArray(arr2) !== true ){
        
        return "Invalid"
    }
    if(arr1.length !==arr2.length){
        return false;
    }
    for(let i =0; i<arr1.length; i++){
        if(arr1[i] !== arr2[i]){
            return false;
        }
    }
     return true
}

// problem-5
function  resultReport( marks ) {

if(Array.isArray(marks) !== true){
    return "Invalid"

}
let total= 0;
let pass= 0;
let fail =0;
for(let i = 0; i<marks.length; i++){
    let mark= marks[i];
    total+=mark;
    if(mark>=40){
        pass++;
    }
    else{
        fail++;
    }
}
let avg =0;
avg = marks.length> 0 ? Math.rounded(total/marks.length): 0;
return{
    finalScore: avg,
    pass: pass,
    fail: fail
} 
}