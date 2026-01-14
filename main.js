let qiymet = prompt("qiymeti daxil edin");
if (qiymet >= 99 && qiymet <= 100) {
  console.log("ela");
} else if (qiymet >= 70 && qiymet <= 89) {
  console.log("yaxshi");
} else if (qiymet >= 50 && qiymet <= 69) {
  console.log("kafi");
} else if (qiymet >= 0 && qiymet <= 49) {
  console.log("kesildiniz");
} else {
  console.log("yalnish qiymet");
}
