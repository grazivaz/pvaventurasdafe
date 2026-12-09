# Clonador de Voz

Projeto independente (não usa nada do ViralLab / Aventuras da Fé).

1. Anexe um MP3 com a voz e salve (a voz fica guardada na sua conta ElevenLabs).
2. Escolha a voz, cole o texto e gere o áudio em MP3.

## Como rodar
1. Crie uma conta em https://elevenlabs.io (clonagem de voz exige plano pago, ex.: Starter) e gere uma API key.
2. `cp env.example .env` e cole a chave em `ELEVENLABS_API_KEY`.
3. `npm start` e abra http://localhost:3000

Sem dependências: só precisa de Node 20.6+.
Use apenas vozes suas ou com autorização de quem fala.
