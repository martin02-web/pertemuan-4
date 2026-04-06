// Operasi Aritmatika menggunakan Arrow Function
const tambah = (a, b) => a + b;
const kurang = (a, b) => a - b;
const kali = (a, b) => a * b;
const bagi = (a, b) => a / b;
const modulo = (a, b) => a % b;

// Fungsi Kalkulator Utama dengan Spread Operator
const kalkulator = (operator, ...angka) => {
  const n1 = parseFloat(angka[0]);
  const n2 = parseFloat(angka[1]);

  switch (operator) {
    case "+":
      return tambah(n1, n2);
    case "-":
      return kurang(n1, n2);
    case "*":
      return kali(n1, n2);
    case "/":
      return bagi(n1, n2);
    case "%":
      return modulo(n1, n2);
    default:
      return 0;
  }
};

// Logika untuk UI
let angkaPertama = "";
let operatorDipilih = "";
const layar = document.getElementById("display");

const inputAngka = (angka) => {
  layar.value += angka;
};

const setOperator = (op) => {
  angkaPertama = layar.value;
  operatorDipilih = op;
  layar.value = "";
};

const hapusLayar = () => {
  layar.value = "";
  angkaPertama = "";
  operatorDipilih = "";
};

const eksekusiHitung = () => {
  const angkaKedua = layar.value;
  // Memanggil fungsi kalkulator dengan Spread Operator
  const hasil = kalkulator(operatorDipilih, angkaPertama, angkaKedua);
  layar.value = hasil;

  // Tetap mencetak di console sesuai contoh tugas modul
  console.log(
    `Hasil ${angkaPertama} ${operatorDipilih} ${angkaKedua} = ${hasil}`,
  );
};
