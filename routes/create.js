// Reaproveita a conexão com o MySQL criada no index.js.
module.exports = (app, conn) => {
  const banco = conn.promise();
  const tituloPagina = 'Adicionar livro';

  // Abre a página com o formulário de cadastro.
  app.get('/create', (req, res) => {
    res.render('create', { tituloPagina });
  });

  // Recebe os dados do formulário e cadastra o livro.
  app.post('/create', async (req, res) => {
    const { titulo, autor, genero, ano_publicacao, quantidade } = req.body ?? {};
    const campos = [titulo, autor, genero, ano_publicacao, quantidade];

    // Verifica se todos os campos foram preenchidos e se os valores são válidos.
    const preenchidos = campos.every(campo => typeof campo === 'string' && campo.trim());
    const ano = Number(ano_publicacao);
    const exemplares = Number(quantidade);

    if (
      !preenchidos || titulo.trim().length > 200 ||
      autor.trim().length > 150 || genero.trim().length > 80 ||
      !Number.isInteger(ano) || ano < 1 || ano > 9999 ||
      !Number.isInteger(exemplares) || exemplares < 0 || exemplares > 4294967295
    ) {
      return res.status(400).render('create', {
        tituloPagina,
        erro: 'Preencha todos os campos e confira o ano e a quantidade de exemplares.',
        livro: req.body,
      });
    }

    // Cada ? recebe um valor na mesma ordem da lista.
    await banco.execute(
      'INSERT INTO livros (titulo, autor, genero, ano_publicacao, quantidade) VALUES (?, ?, ?, ?, ?)',
      [titulo.trim(), autor.trim(), genero.trim(), ano, exemplares]
    );

    // Volta ao acervo depois de cadastrar o livro.
    res.redirect(303, '/acervo');
  });
};