// Servidor sem dependências. Rode: npm start
const http = require("http");
const fs = require("fs");
const path = require("path");

const KEY = process.env.ELEVENLABS_API_KEY;
const PORT = process.env.PORT || 3000;
const API = "https://api.elevenlabs.io/v1";
const MAX = 10 * 1024 * 1024;

const send = (res, status, body, type = "application/json") => {
  res.writeHead(status, { "Content-Type": type, "Cache-Control": "no-store" });
  res.end(typeof body === "string" || Buffer.isBuffer(body) ? body : JSON.stringify(body));
};
const err = (res, status, error) => send(res, status, { error });

function readBody(req, limit) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on("data", (c) => {
      size += c.length;
      if (size > limit) { reject(new Error("grande")); req.destroy(); return; }
      chunks.push(c);
    });
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

const eleven = (p, opts = {}) =>
  fetch(API + p, { ...opts, headers: { "xi-api-key": KEY, ...(opts.headers || {}) } });
const detail = async (r, fallback) => {
  const d = await r.json().catch(() => ({}));
  return (d.detail && (d.detail.message || (typeof d.detail === "string" && d.detail))) || fallback;
};

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  try {
    if (req.method === "GET" && url.pathname === "/") {
      return send(res, 200, fs.readFileSync(path.join(__dirname, "public", "index.html")), "text/html; charset=utf-8");
    }
    if (!url.pathname.startsWith("/api/")) return err(res, 404, "Não encontrado");
    if (!KEY) return err(res, 500, "Falta a chave ELEVENLABS_API_KEY. Veja o README.");

    // Listar vozes salvas
    if (req.method === "GET" && url.pathname === "/api/vozes") {
      const r = await eleven("/voices");
      if (!r.ok) return err(res, r.status, await detail(r, "Falha ao listar vozes."));
      const d = await r.json();
      const voices = d.voices.filter((v) => v.category === "cloned").map((v) => ({ id: v.voice_id, name: v.name }));
      return send(res, 200, { voices });
    }

    // Salvar voz: corpo = bytes do MP3, nome em ?name=
    if (req.method === "POST" && url.pathname === "/api/vozes") {
      const name = (url.searchParams.get("name") || "").trim();
      if (!name) return err(res, 400, "Dê um nome para a voz.");
      let buf;
      try { buf = await readBody(req, MAX); } catch { return err(res, 413, "Arquivo muito grande (máx. 10 MB)."); }
      if (!buf.length) return err(res, 400, "Anexe um arquivo MP3.");
      const form = new FormData();
      form.append("name", name);
      form.append("files", new Blob([buf], { type: "audio/mpeg" }), "voz.mp3");
      const r = await eleven("/voices/add", { method: "POST", body: form });
      if (!r.ok) return err(res, r.status, await detail(r, "Não foi possível criar a voz."));
      const d = await r.json();
      return send(res, 200, { id: d.voice_id, name });
    }

    // Apagar voz
    if (req.method === "DELETE" && url.pathname === "/api/vozes") {
      const id = url.searchParams.get("id") || "";
      if (!/^[\w-]+$/.test(id)) return err(res, 400, "id inválido");
      const r = await eleven(`/voices/${id}`, { method: "DELETE" });
      if (!r.ok) return err(res, r.status, await detail(r, "Falha ao apagar."));
      return send(res, 200, { ok: true });
    }

    // Texto -> áudio
    if (req.method === "POST" && url.pathname === "/api/falar") {
      const { voiceId, text, stability = 0.5, similarity = 0.8 } = JSON.parse((await readBody(req, 100000)).toString() || "{}");
      if (!/^[\w-]+$/.test(voiceId || "")) return err(res, 400, "Escolha uma voz.");
      if (!text || !text.trim()) return err(res, 400, "Digite um texto.");
      if (text.length > 5000) return err(res, 400, "Texto muito longo (máx. 5000 caracteres por vez).");
      const r = await eleven(`/text-to-speech/${voiceId}?output_format=mp3_44100_128`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "audio/mpeg" },
        body: JSON.stringify({
          text,
          model_id: "eleven_multilingual_v2",
          voice_settings: { stability, similarity_boost: similarity },
        }),
      });
      if (!r.ok) return err(res, r.status, await detail(r, "Falha ao gerar o áudio."));
      return send(res, 200, Buffer.from(await r.arrayBuffer()), "audio/mpeg");
    }

    err(res, 404, "Não encontrado");
  } catch (e) {
    err(res, 500, "Erro interno: " + e.message);
  }
});

server.listen(PORT, () => console.log(`Clonador de Voz rodando em http://localhost:${PORT}`));
