var experience =30;
var startingSalary=45000;
var finalSalary=startingSalary;
for(var i=1;i<=experience;i++){
   finalSalary=finalSalary+(startingSalary*0.05);
   startingSalary=finalSalary;
}
console.log(finalSalary.toFixed(2));