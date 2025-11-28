const express = require("express");
const router = express.Router();
const { createMessage, getAllMessages,deleteQuery} = require("../controllers/contactController");

router.post("/send", createMessage);
router.get("/all", getAllMessages);
router.delete("/delete/:id",deleteQuery)

module.exports = router;
