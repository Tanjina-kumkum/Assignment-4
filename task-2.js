// Problem-2
function  onlyCharacter( str ) {
  if( typeof str !== "string"){
    return "Invalid"
  }
let character = str.split(" ").join("");
let upperCasecharacter = character.toUpperCase()
  return  upperCasecharacter ;
}
  
let result = onlyCharacter("Cy   bar- At  tac k  ")
 console.log(result);
 

