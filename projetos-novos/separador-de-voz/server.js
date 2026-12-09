// Servidor sem dependências Node. Usa o Demucs (Python) para separar as faixas.
const http = require("http");
const fs = require("fs");
const os = require("os");
const path = require("path");
const crypto = require("crypto");
const { spawn } = require("child_process");

const PORT = process.env.PORT || 3000;
const PYTHON = process.env.PYTHON || "python3";
const MAX = 200 * 1024 * 1024;
const ROOT = fs.mkdtempSync(path.join(os.tmpdir(), "separador-"));
const jobs = new Map();

const send = (res, status, body, type = "application/json") => {
  res.writeHead(status, { "Content-Type": type, "Cache-Control": "no-store" });
  res.end(typeof body === "string" || Buffer.isBuffer(body) ? body : JSON.stringify(body));
};

function saveBody(req, file, limit) {
  return new Promise((resolve, reject) => {
    const out = fs.createWriteStream(file);
    let size = 0;
    req.on("data", (c) => {
      size += c.length;
      if (size > limit) { out.destroy(); req.destroy(); reject(new Error("grande")); }
    });
    req.pipe(out);
    out.on("finish", () => resolve(size));
    req.on("error", reject);
    out.on("error", reject);
  });
}

function startJob(id, input, mode) {
  const job = jobs.get(id);
  const outDir = path.join(ROOT, id, "out");
  const args = ["-m", "demucs", "--mp3", "--mp3-bitrate", "320", "-o", outDir];
  if (mode === "voz") args.push("--two-stems=vocals");
  args.push(input);
  const p = spawn(PYTHON, args);
  let log = "";
  const onData = (d) => { log += d.toString(); job.log = log.slice(-400); const m = log.match(/(\d+)%\|/g); if (m) job.progress = parseInt(m[m.length - 1]); };
  p.stdout.on("data", onData);
  p.stderr.on("data", onData);
  p.on("error", () => { job.status = "erro"; job.error = `Não encontrei o Python ("${PYTHON}"). Veja o README.`; });
  p.on("close", (code) => {
    if (job.status === "erro") return;
    if (code !== 0) { job.status = "erro"; job.error = "O Demucs falhou. Veja o README (instalação). Detalhe: " + job.log; return; }
    // saída: out/<modelo>/<nome da faixa>/*.mp3
    const model = fs.readdirSync(outDir)[0];
    const track = fs.readdirSync(path.join(outDir, model))[0];
    const dir = path.join(outDir, model, track);
    job.dir = dir;
    job.files = fs.readdirSync(dir).filter((f) => f.endsWith(".mp3"));
    job.status = "pronto";
  });
}

const LABEL = { "vocals.mp3": "Voz", "no_vocals.mp3": "Instrumental (sem voz)", "drums.mp3": "Bateria", "bass.mp3": "Baixo", "other.mp3": "Outros instrumentos" };

http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  try {
    if (req.method === "GET" && url.pathname === "/")
      return send(res, 200, fs.readFileSync(path.join(__dirname, "public", "index.html")), "text/html; charset=utf-8");

    if (req.method === "POST" && url.pathname === "/api/separar") {
      const id = crypto.randomBytes(8).toString("hex");
      const ext = (path.extname(url.searchParams.get("name") || "").toLowerCase().replace(/[^.\w]/g, "")) || ".mp3";
      const mode = url.searchParams.get("modo") === "tudo" ? "tudo" : "voz";
      fs.mkdirSync(path.join(ROOT, id));
      const input = path.join(ROOT, id, "musica" + ext);
      try { await saveBody(req, input, MAX); } catch { return send(res, 413, { error: "Arquivo muito grande (máx. 200 MB)." }); }
      jobs.set(id, { status: "processando", progress: 0, log: "", files: [] });
      startJob(id, input, mode);
      return send(res, 200, { id });
    }

    const m = url.pathname.match(/^\/api\/jobs\/(\w+)(?:\/(.+))?$/);
    if (req.method === "GET" && m) {
      const job = jobs.get(m[1]);
      if (!job) return send(res, 404, { error: "Trabalho não encontrado." });
      if (!m[2]) return send(res, 200, { status: job.status, progress: job.progress, error: job.error, files: job.files.map((f) => ({ file: f, label: LABEL[f] || f })) });
      const f = path.basename(m[2]);
      if (job.status !== "pronto" || !job.files.includes(f)) return send(res, 404, { error: "Arquivo não encontrado." });
      const data = fs.readFileSync(path.join(job.dir, f));
      res.writeHead(200, { "Content-Type": "audio/mpeg", "Content-Length": data.length, "Content-Disposition": `inline; filename="${f}"` });
      return res.end(data);
    }
    send(res, 404, { error: "Não encontrado" });
  } catch (e) {
    send(res, 500, { error: "Erro interno: " + e.message });
  }
}).listen(PORT, () => console.log(`Separador de Voz rodando em http://localhost:${PORT}`));

process.on("exit", () => fs.rmSync(ROOT, { recursive: true, force: true }));
process.on("SIGINT", () => process.exit(0));
