const db = require('../models/database');

// Récupérer tous les articles (avec filtres optionnels)
const getArticles = (req, res) => {
  try {
    const { categorie, auteur, date } = req.query;
    let query = 'SELECT * FROM articles WHERE 1=1';
    const params = [];

    if (categorie) {
      query += ' AND categorie = ?';
      params.push(categorie);
    }
    if (auteur) {
      query += ' AND auteur = ?';
      params.push(auteur);
    }
    if (date) {
      query += ' AND date = ?';
      params.push(date);
    }

    const articles = db.prepare(query).all(...params);

    // Convertir les tags en tableau pour chaque article
    const result = articles.map(article => ({
      ...article,
      tags: article.tags ? article.tags.split(',') : []
    }));

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

// Récupérer un article par ID
const getArticleById = (req, res) => {
  try {
    const { id } = req.params;
    const article = db.prepare('SELECT * FROM articles WHERE id = ?').get(id);

    if (!article) {
      return res.status(404).json({ message: 'Article non trouvé' });
    }

    article.tags = article.tags ? article.tags.split(',') : [];
    res.status(200).json(article);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

// Créer un article
const createArticle = (req, res) => {
  try {
    const { titre, contenu, auteur, categorie, tags } = req.body;

    if (!titre || titre.trim() === '') {
      return res.status(400).json({ message: 'Le titre est obligatoire' });
    }
    if (!auteur || auteur.trim() === '') {
      return res.status(400).json({ message: "L'auteur est obligatoire" });
    }
    if (!contenu || contenu.trim() === '') {
      return res.status(400).json({ message: 'Le contenu est obligatoire' });
    }
    if (!categorie || categorie.trim() === '') {
      return res.status(400).json({ message: 'La catégorie est obligatoire' });
    }

    const date = new Date().toISOString().split('T')[0];
    const tagsString = Array.isArray(tags) ? tags.join(',') : (tags || '');

    const stmt = db.prepare(
      'INSERT INTO articles (titre, contenu, auteur, date, categorie, tags) VALUES (?, ?, ?, ?, ?, ?)'
    );
    const result = stmt.run(titre, contenu, auteur, date, categorie, tagsString);

    res.status(201).json({
      message: 'Article créé avec succès',
      id: result.lastInsertRowid
    });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

// Modifier un article
const updateArticle = (req, res) => {
  try {
    const { id } = req.params;
    const { titre, contenu, categorie, tags } = req.body;

    const article = db.prepare('SELECT * FROM articles WHERE id = ?').get(id);
    if (!article) {
      return res.status(404).json({ message: 'Article non trouvé' });
    }

    const newTitre = titre || article.titre;
    const newContenu = contenu || article.contenu;
    const newCategorie = categorie || article.categorie;
    const newTags = tags ? (Array.isArray(tags) ? tags.join(',') : tags) : article.tags;

    db.prepare(
      'UPDATE articles SET titre = ?, contenu = ?, categorie = ?, tags = ? WHERE id = ?'
    ).run(newTitre, newContenu, newCategorie, newTags, id);

    res.status(200).json({ message: 'Article modifié avec succès' });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

// Supprimer un article
const deleteArticle = (req, res) => {
  try {
    const { id } = req.params;
    const article = db.prepare('SELECT * FROM articles WHERE id = ?').get(id);

    if (!article) {
      return res.status(404).json({ message: 'Article non trouvé' });
    }

    db.prepare('DELETE FROM articles WHERE id = ?').run(id);
    res.status(200).json({ message: 'Article supprimé avec succès' });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

// Rechercher des articles
const searchArticles = (req, res) => {
  try {
    const { query } = req.query;

    if (!query || query.trim() === '') {
      return res.status(400).json({ message: 'Le paramètre query est obligatoire' });
    }

    const articles = db.prepare(
      "SELECT * FROM articles WHERE titre LIKE ? OR contenu LIKE ?"
    ).all(`%${query}%`, `%${query}%`);

    const result = articles.map(article => ({
      ...article,
      tags: article.tags ? article.tags.split(',') : []
    }));

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

module.exports = {
  getArticles,
  getArticleById,
  createArticle,
  updateArticle,
  deleteArticle,
  searchArticles
};