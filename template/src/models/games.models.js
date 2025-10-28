// definiciones que corresponde a la bd
const pool = require("../config/conex")

const selectGames = async ()=>{
    const select = "SELECT sales.idsales AS sale_id, games.title, sales.quantity, games.price, (sales.quantity * games.price) AS total_price, sales.date FROM sales INNER JOIN games ON sales.idgames = games.idgames";
        const [result] = await pool.query(select)
        return result
}
const searchGameByGenreAndName = async(genre, name)=>{
    const select = "SELECT * FROM games WHERE genre = ? AND title = ?";
    const [result] = await pool.query(select,[genre, name])
    return result
}
module.exports = {selectGames, searchGameByGenreAndName}