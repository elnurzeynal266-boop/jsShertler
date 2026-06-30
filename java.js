"use strict"

// if else Muqayise
let name = "Elnur" ;
let age = 40;
// 40 yaşından yuxari Müdir vəzifəsinə işçi axtarılır
if(age >=40){
    console.log("Səndən Müdür Çıxar:)")}
else {
    console.log("Hələ Cavansan" )
};
let ad = "Ramizxan";
let yas = 2;
// Baxçaya 2 yaşdan yuxarı uşaqlar qeydiyyat olunur
if(yas >=2){
    console.log("Baxçaya gedə Bilərsən")
}
else{
    console.log("Çox Balacasan");
}

//Təhsil üçün sənədlər Elnur bəy tərəfindən göndərilib

if(name="Elnur"){
    console.log("Sənədləriniz Bizdədir")
}else{
    console.log("Sənədlər bizə təqdim olunmayib")
};
// Dövlət qulluğuna qəbul 30 yaşina qədərdir
if(age<=30){
    console.log("Sizin Yaşiniz uyğundur")
}else{
    console.log("Sizin yaşınız 30dan yuxarıdır")
};
// yalnız dəyərin yoxlanması
let number = 9;
if(number=="9"){
    console.log("cavab dogrudur")
}else{
    console.log("Cavab Səhvdir")
};
if(number==="9"){
    console.log("Rəqəm düz olsada tipi başqadır")
}else("Düzdür");

// cut ve tek
if(number %2 === 0){
    console.log("ədəd cütdur");
}else{
    console.log("ədəd təkdir");
}
 let reqem = 12;
 let say = 0; 
 let eded = -5;
 if(reqem %2===0){
    console.log("ədəd cütdur");
}else{
    console.log("ədəd təkdir");
}
// məni müsbət
if (number>0){
    console.log("ədəd müsbətdir");
}else if(say==0){
console.log("say 0-dir")
}
; if(eded<0) {
    console.log("Ədəd mənfidir")}
    else{
        console.log("ədəd müsbət")
    };
 //2 ədəd Şərt nnestid
let hasID =true;
if(age>=20){
if (hasID){
    console.log("Xoş gəlmisiniz");
}else{
    console.log("Şəxsiyyət vəsiqəsini təqdim  edin")
}}else{
    console.log("Yaşınız azdır")
}



//switch case 
let hefteGunu = 5; 

switch (hefteGunu) {
    case 1:
        console.log("Bazar ertəsi");
        break;
    case 2:
        console.log("Çərşənbə axşamı");
        break;
    case 3:
        console.log("Çərşənbə");
        break;
    case 4:
        console.log("Cümə axşamı");
        break;
    case 5:
        console.log("Cümə");
        break;
    case 6:
        console.log("Şənbə");
        break;
    case 7:
        console.log("Bazar");
        break;
    default:
        console.log("Yanlish gun nomresi");
}
// Həftənin günü: "Cümə"


//login parol
let istifadechi = "Elnur"; 
let sifre = "1986";

if (istifadechi === "Elnur" && sifre === "1234") {
    console.log("Xos geldiniz!");
} else {
    console.log("Giris redd edildi");
}

//Qiymət kalkulyatoru  Düz cavab B

let xal = 83;

if (xal >= 90) {
    console.log("A");
} else if (xal >= 80) {
    console.log("B");
} else if (xal >= 70) {
    console.log("C");
} else if (xal >= 60) {
    console.log("D");
} else {
    console.log("F");
}