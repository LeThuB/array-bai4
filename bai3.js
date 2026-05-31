let nhapSo = prompt("Mời bạn nhập vào dãy số bất kỳ");

let chuyenArr = nhapSo.split("");
let max = Number(chuyenArr[0]);
for( let i = 0; i <= chuyenArr.length - 1; i = i + 1){
    
 if (Number(chuyenArr[i]) > max){
    max = Number(chuyenArr[i]);
 }
 
}
alert("Số lớn nhất là "+ max);