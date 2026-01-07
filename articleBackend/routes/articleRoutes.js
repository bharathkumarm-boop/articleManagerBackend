const express = require('express');
const router = express.Router();
const articleController = require('../controllers/articleController');

router.post('/articles', articleController.createArticle);
router.get('/articles', articleController.getAllArticles);
router.get('/articles/:id', articleController.getArticlesById);
router.put('/articles/:id', articleController.updateArticleById);
router.delete('/articles/:id', articleController.deleteArticleById);
router.patch('/articles/:id/publish', articleController.publishById);
router.patch('/articles/:id/archive', articleController.archiveById);

module.exports = router;