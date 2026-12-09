# Separador de Voz

Projeto independente. Envie uma música (MP3, WAV, FLAC, M4A) e receba:
- **Voz + instrumental** (2 faixas), ou
- **Voz, bateria, baixo e outros instrumentos** (4 faixas).

Usa o [Demucs](https://github.com/adefossez/demucs), gratuito e de código aberto. Roda no seu computador: sem chave, sem conta, e sua música não sai da sua máquina.

## Instalação (uma vez)
1. Instale Node 18+, Python 3.9+ e ffmpeg.
2. `pip install -r requirements.txt` (baixa ~2 GB na primeira vez; o modelo é baixado no primeiro uso).

## Uso
`npm start` e abra http://localhost:3000

Sem placa de vídeo NVIDIA, uma música de 3 min leva alguns minutos. Com placa, segundos.
Se o comando do Python no seu sistema for outro (ex.: `python` no Windows): `PYTHON=python npm start`.
