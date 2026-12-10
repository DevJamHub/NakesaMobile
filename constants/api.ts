export const alamatApi = "https://raw.githubusercontent.com/DevJamHub/NakesaMobile/main/api"; // [1]

/* ======================== EXPLANATION ========================
[1]: Bagian depan alamat (endpoint) External API, ditulis sekali di sini lalu dipakai semua function
yang mengambil data. File JSON di folder api/ disediakan GitHub lewat alamat ini, jadi
`${alamatApi}/praktik.json` menjadi alamat lengkap untuk data praktik. File di api/ hanya boleh
diambil lewat fetch(), jangan di-import, supaya datanya benar-benar datang dari internet.
=================================================================*/
