const mongoose = require('mongoose')
function Connection() {
    const mongoURI = "mongodb+srv://hari:Chat.%402004@cluster0.00xd0bl.mongodb.net/chat"
    mongoose.connect(mongoURI)
    .then(() => console.log("connected"))
    .catch(err => console.log(err))
}
module.exports = Connection
