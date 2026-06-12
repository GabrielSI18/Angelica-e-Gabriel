$ErrorActionPreference = 'Stop'
$magick = "C:\Program Files\ImageMagick-7.1.2-Q16-HDRI\magick.exe"
$src = "C:\Users\gabri\Documents\Projetos\angelica"
$out = "C:\Users\gabri\Documents\Projetos\angelica\site\assets\img"

function Convert-Img($inFile, $outName, $maxSize = 1600, $quality = 80) {
    $outFile = Join-Path $out $outName
    & $magick "$inFile" -auto-orient -strip -resize "${maxSize}x${maxSize}>" -quality $quality "$outFile"
    if ($LASTEXITCODE -ne 0) { Write-Output "FAIL: $inFile" } else { Write-Output "ok: $outName" }
}

# --- Capitulos ---
Convert-Img "$src\primeiro_show.HEIC" "01-primeiro-show.webp"
Convert-Img "$src\primeira_figurinha.PNG" "02-primeira-figurinha.webp" 900 85
Convert-Img "$src\aqui_eu_ja_sabia.PNG" "03-aqui-eu-ja-sabia.webp" 900 85
Convert-Img "$src\pedido_namoro.HEIC" "04-pedido-namoro.webp"
Convert-Img "$src\primeiro_carnaval_juntos.HEIC" "05-carnaval.webp"
Convert-Img "$src\primeira_viagem_escondida.jpg" "06-viagem-1.webp"
Convert-Img "$src\foto_2_primeira_viagem_escondida.jpg" "06-viagem-2.webp"
Convert-Img "$src\foto_3_primeira_viagem_escondida.jpg" "06-viagem-3.webp"
Convert-Img "$src\foto_4_primeira_viagem_escondida.jpg" "06-viagem-4.webp"
Convert-Img "$src\compra_apartamento.JPG" "07-apartamento.webp"
Convert-Img "$src\noivos.JPG" "08-noivos-1.webp"
Convert-Img "$src\noivos_2.jpg" "08-noivos-2.webp"

# --- Book noivado ---
$i = 1
Get-ChildItem "$src\BOOK NOIVADO\*.JPG" | Sort-Object Name | ForEach-Object {
    Convert-Img $_.FullName ("08-book-{0:D2}.webp" -f $i)
    $i++
}

# --- Casamento ---
$i = 1
Get-ChildItem "$src\CASAMENTO\*" -Include *.jpg,*.JPG,*.HEIC | Sort-Object Name | ForEach-Object {
    Convert-Img $_.FullName ("09-casamento-{0:D2}.webp" -f $i)
    $i++
}

# --- Viagem internacional ---
$i = 1
Get-ChildItem "$src\PRIMEIRA VIAGEM INTERNACIONAL\*" -Include *.HEIC | Sort-Object Name | ForEach-Object {
    Convert-Img $_.FullName ("10-intl-{0:D2}.webp" -f $i)
    $i++
}

# --- Gravidez / Bryan ---
Convert-Img "$src\teste_gravidez.HEIC" "11-teste-gravidez.webp"
Convert-Img "$src\foto_na_praia_primeiro_mes_gravidez.HEIC" "11-praia-gravidez.webp"
$i = 1
Get-ChildItem "$src\revelacao_BRYAN\*" -Include *.jpg,*.jpeg | Sort-Object Name | ForEach-Object {
    Convert-Img $_.FullName ("12-revelacao-{0:D2}.webp" -f $i)
    $i++
}

# --- Momentos avulsos (mosaico) ---
$named = @('primeiro_show','primeira_figurinha','aqui_eu_ja_sabia','pedido_namoro','primeiro_carnaval_juntos','primeira_viagem_escondida','foto_2_primeira_viagem_escondida','foto_3_primeira_viagem_escondida','foto_4_primeira_viagem_escondida','compra_apartamento','noivos','noivos_2','teste_gravidez','foto_na_praia_primeiro_mes_gravidez')
$i = 1
Get-ChildItem "$src\*" -Include *.jpg,*.JPG,*.jpeg,*.HEIC -File | Where-Object { $named -notcontains $_.BaseName } | Sort-Object Name | ForEach-Object {
    Convert-Img $_.FullName ("momento-{0:D2}.webp" -f $i) 1200 78
    $i++
}

Write-Output "DONE"
