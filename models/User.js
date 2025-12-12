import mongoose from "mongoose";
import bcrypt from 'bcrypt'

const UserSchema = new mongoose.Schema({
    name: {type: String,  requried: true },
    name: {type: String,  requried: true, unique: true },
    name: {type: String,  requried: true },
}, {timesstamps: true })

UserSchema.methods.comparePassword = function (password){
    return bcrypt.compareSync(password, this.password)
}

const User = mongoose.model("User", UserSchema)

export default User;