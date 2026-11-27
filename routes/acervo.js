const { Router } = require('express');

module.exports = (app, conn) => {
  // Reaproveita a conexão do index.js para usar await.
  const banco = conn.promise();
  const router = Router();

  // Confere o ID antes de editar ou excluir.
  router.param('id', (req, res, next, id) => {
    if (!/^[1-9]\d*$/.test(id) || Number(id) > 4294967295) {
      return res.status(400).send('ID de livro inválido.');
    }
    next();
  });

  // Lista os livros na página do acervo.
  router.get('/', async (req, res) => {
    const [livros] = await banco.query('SELECT * FROM livros ORDER BY id');
    res.render('acervo', { livros, tituloPagina: 'Acervo' });
  });

  // Valida os dados do formulário e atualiza o livro pelo ID.
  router.post('/:id/editar', async (req, res) => {
    const { id } = req.params;
    const { titulo, autor, genero, ano_publicacao, quantidade } = req.body ?? {};
    const ano = Number(ano_publicacao);
    const exemplares = Number(quantidade);

    if (![titulo, autor, genero].every(campo => typeof campo === 'string' && campo.trim())) {
      return res.status(400).send('Preencha o título, o autor e o gênero.');
    }

    if (
      !Number.isInteger(ano) || ano < 1 || ano > 9999 ||
      !quantidade || !Number.isInteger(exemplares) || exemplares < 0 || exemplares > 4294967295
    ) {
      return res.status(400).send('Informe um ano válido e uma quantidade inteira a partir de zero.');
    }

    // Os valores são passados na mesma ordem dos ? da consulta.
    const [resultado] = await banco.execute(
      'UPDATE livros SET titulo = ?, autor = ?, genero = ?, ano_publicacao = ?, quantidade = ? WHERE id = ?',
      [titulo.trim(), autor.trim(), genero.trim(), ano, exemplares, id]
    );

    if (!resultado.affectedRows) return res.status(404).send('Livro não encontrado.');
    res.redirect(303, '/acervo');
  });

  // Exclui o livro pelo ID e volta para a lista.
  router.post('/:id/excluir', async (req, res) => {
    const [resultado] = await banco.execute(
      'DELETE FROM livros WHERE id = ?',
      [req.params.id]
    );

    if (!resultado.affectedRows) return res.status(404).send('Livro não encontrado.');
    res.redirect(303, '/acervo');
  });

  // Registra todas as rotas sob /acervo.
  app.use('/acervo', router);
};