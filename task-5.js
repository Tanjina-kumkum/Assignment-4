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

console.log(resultReport([]));
