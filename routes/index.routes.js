const express = require("express");
const router = express.Router();
const multer = require("multer");
const jwt = require("jsonwebtoken");
const supabase = require("../config/supabaseClient");

const upload = multer({ storage: multer.memoryStorage() });

const isAuth = (req, res, next) => {
    const token = req.cookies.token;
    if (!token) return res.redirect("/user/login");
    try {
        req.user = jwt.verify(token, process.env.JWT_SECRET);
        next();
    } catch (err) {
        res.clearCookie("token").redirect("/user/login");
    }
};

router.get("/", isAuth, async (req, res) => {
    try {
        const { data: files, error } = await supabase.storage
            .from("File")
            .list('', { sortBy: { column: 'created_at', order: 'desc' } });

        const filesWithUrls = files.map(file => {
            const { data } = supabase.storage.from("File").getPublicUrl(file.name);
            return { ...file, url: data.publicUrl };
        });

        res.render("home", { files: filesWithUrls });
    } catch (err) {
        res.render("home", { files: [], error: "Bucket error" });
    }
});

router.post("/upload", isAuth, upload.single("file"), async (req, res) => {
    try {
        if (!req.file) return res.redirect("/");
        const fileName = `${Date.now()}-${req.file.originalname}`;
        const { error } = await supabase.storage.from("File").upload(fileName, req.file.buffer);
        if (error) throw error;
        res.redirect("/");
    } catch (err) {
        res.status(500).send(err.message);
    }
});

module.exports = router;