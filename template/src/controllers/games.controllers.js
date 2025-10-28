const {selectGames,searchGameByGenreAndName} = require("../models/games.models");

const getAllGames = async (req, res)=>{
    try{
        const result = await selectGames()
        res.json(result)
    }
    catch(error){
        res.status(500).json({message:"error del servidor",error:error})
    }
}
const getGames = async (req, res)=>{
    try{
        const {genre, name} = req.params;
        const result = await searchGameByGenreAndName(genre, name)
        res.json(result)
    }catch(error){
        res.status(500).json({message:"error del servidor",error:error})
    }   
}
module.exports = {getAllGames,getGames}