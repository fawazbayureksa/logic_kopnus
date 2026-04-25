<?php

echo "Masukkan N: ";
$nilaiN = trim(fgets(STDIN));

echo "Masukkan Baris: ";
$baris = trim(fgets(STDIN));

echo "Masukkan kolom: ";
$kolom = trim(fgets(STDIN));

// echo "Nilai N: $nilaiN\n";
// echo "baris: $baris\n";
// echo "kolom: $kolom\n";

$result = '';

for ($i = 1; $i <= $baris; $i++) {
    $result .= $nilaiN;
}
for ($j = 1; $j <= $kolom; $j++) {
    echo $result . PHP_EOL;
}

// ++++
// ++++
// ++++