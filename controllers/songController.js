import axios from "axios";

/* ============================
   GET SONGS
============================ */
const getSongs = async (req, res) => {
    try {
        const response = await axios.get(
            'https://api.jamendo.com/v3.0/tracks/?client_id=856dbbba&format=jsonpretty&limit=15'
        );

        const data = response.data;
        res.status(200).json(data);
    } catch (error) {
        console.error("getSongs error:", error.message);
        res.status(500).json({ message: error.message });
    }
};

/* ============================
   GET PLAYLIST BY TAG
============================ */
const getPlayListByTag = async (req, res) => {
    try {
        const tag = (req.params.tag || req.query.tag || "").toString().trim();
        if (!tag) {
            return res.status(400).json({ message: "Missing Tag Parameter!" });
        }

        const limit = parseInt(req.query.limit ?? "10", 10) || 10;
        const clientId = '856dbbba';

        const params = {
            client_id: clientId,
            format: "jsonpretty",
            tags: tag,
            limit
        };

        const response = await axios.get(
            'https://api.jamendo.com/v3.0/tracks/',
            { params }
        );

        return res.status(200).json(response.data);
    } catch (error) {
        console.error("getPlayListByTag error:", error?.response?.data ?? error.message ?? error);
        return res.status(500).json({ message: "Failed to fetch data!" });
    }
};

/* ============================
   TOGGLE favorite
============================ */
const togglefavorite = async (req, res) => {
    try {
        const user = req.user;

        if (!user) {
            return res.status(401).json({ message: "Not authenticated!" });
        }

        // ✅ CHANGED: song comes directly from body (not req.body.song)
        const song = req.body;

        // ✅ CHANGED: validation
        if (!song || !song.id) {
            return res.status(400).json({
                message: "Song data is missing or invalid!"
            });
        }

        // ✅ CHANGED: clean corrupted data (prevents null crashes)
        user.favorites = user.favorites.filter(
            fav => fav && fav.id
        );

        const exists = user.favorites.find(
            (fav) => fav.id === song.id
        );

        // ✅ CHANGED: proper toggle logic
        if (exists) {
            user.favorites = user.favorites.filter(
                (fav) => fav.id !== song.id
            );
        } else {
            user.favorites.push({
                id: song.id,
                name: song.name,
                artist_name: song.artist_name,
                image: song.image,
                duration: song.duration,
                audio: song.audio
            });
        }

        await user.save();

        return res.status(200).json({
            message: "favorite updated successfully!",
            favorites: user.favorites
        });

    } catch (error) {
        console.error("togglefavorite error:", error.message);
        return res.status(500).json({
            message: "favorite not added, something went wrong!"
        });
    }
};

export { getSongs, getPlayListByTag, togglefavorite };
