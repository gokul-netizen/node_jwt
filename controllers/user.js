import { client } from "../lib/database.js";

export async function userProfile(req, res) {
    try {

        const userId = req.user; 

        const result = await client.query(
            "SELECT id , username , email , created_at FROM users WHERE id = $1",
            [userId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        return res.json({
            user: result.rows[0]
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
}