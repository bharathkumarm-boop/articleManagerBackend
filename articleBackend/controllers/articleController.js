const article = require('../model/articleSchema');

exports.createArticle = async (req,res)=>{
    try {   
        const  {title,content} = req.body;
        const newArticle = await article.create({
            title,
            content});
            res.status(201).json({message:"Article created successfully",data:newArticle});
        } catch (error) {
        res.status(500).json({message:"Internal Server Error"});
    }
};

exports.updateArticleById = async(req, res) =>{
    try{
        const {id} = req.params;
        const {title,content} = req.body;
        
        const updatedArticle = await article.findById(id);
        if(!updatedArticle){
            return res.status(404).json({message:"Article not found"});
        }
        if(updatedArticle.status !== 'draft'){
            return res.status(403).json({message:"Only draft articles can be updated"});
        }
        updatedArticle.title = title;
        updatedArticle.content = content;
        await updatedArticle.save();
        res.status(200).json({message:"Article updated successfully",data:updatedArticle}); 
    }catch (error) {   
        res.status(500).json({message:"Internal Server Error"});
    }
}



exports.publishById = async(req,res)=>{
    try {
        const {id} = req.params;
        const articleData = await article.findById(id);
        if(!articleData){
            return res.status(404).json({message:"Article not found"});
        }
        if (articleData.status !== 'draft'){
            return res.status(403).json({message:"Only draft articles can be published"});
        }
        articleData.status = 'published';
        await articleData.save();
        res.status(200).json({message:"Article published successfully",data:articleData});
        } catch (error) {
        res.status(500).json({message:"Internal Server Error"});
    }
}
exports.archiveById = async(req,res)=>{
    try {
        const {id} = req.params;
        const articleData = await article.findById(id);
        if(!articleData){
            return res.status(404).json({message:"Article not found"});
        }
        if (articleData.status !== 'published'){
            return res.status(403).json({message:"Only published articles can be archieved"});
        }
        articleData.status = 'archived';
        await articleData.save();
        res.status(200).json({message:"Article archived successfully",data:articleData});
        } catch (error) {
        res.status(500).json({message:"Internal Server Error"});
    }
}

exports.deleteArticleById = async(req,res)=>{
    try{
        const {id} = req.params;
        const dArticle = await article.findById(id);
         if(!dArticle){
            return res.status(404).json({message:"Article not found"});
        }
        if(dArticle.status !== 'published'){
            return res.status(403).json({message:"Only published articles can be deleted"});
        }
        await dArticle.deleteOne();
        res.status(200).json({message:"Article deleted successfully"});
    }catch (error) {
        res.status(500).json({message:"Internal Server Error"});
    }
}

exports.getAllArticles = async (req,res)=>{
    try {
        const articles = await article.find();
        if(articles.length === 0){
            return res.status(404).json({message:"No articles found"});
        }
        res.status(200).json({data:articles});
    } catch (error) {
        res.status(500).json({message:"Internal Server Error"});
    }
}

exports.getArticlesById = async(req,res)=>{
    try {
        const {id} = req.params;
        const articles = await article.findById(id);
        if(!articles){
             return res.status(404).json({message:"Article not found"});
        }
        res.status(200).json({data:articles});
    }   catch (error) {
        res.status(500).json({message:"Internal Server Error"});
    }
}



        