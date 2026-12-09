// Pede senha (segredo SENHA) antes de mostrar o site.
export default {
  async fetch(request, env) {
    const senha = env.SENHA;
    if (!senha) {
      return new Response("Site bloqueado: crie o segredo SENHA nas configurações do Worker.", {
        status: 503, headers: { "content-type": "text/plain; charset=utf-8" },
      });
    }
    const auth = request.headers.get("Authorization") || "";
    if (auth.startsWith("Basic ")) {
      let dados = "";
      try { dados = atob(auth.slice(6)); } catch (e) {}
      const digitada = dados.slice(dados.indexOf(":") + 1);
      if (dados.includes(":") && igual(digitada, senha)) {
        return env.ASSETS.fetch(request);
      }
    }
    return new Response("Senha necessária.", {
      status: 401,
      headers: {
        "WWW-Authenticate": 'Basic realm="Mapa Astral", charset="UTF-8"',
        "content-type": "text/plain; charset=utf-8",
      },
    });
  },
};

function igual(a, b) {
  const x = new TextEncoder().encode(a), y = new TextEncoder().encode(b);
  let d = x.length ^ y.length;
  for (let i = 0; i < Math.max(x.length, y.length); i++) d |= (x[i] || 0) ^ (y[i] || 0);
  return d === 0;
}
