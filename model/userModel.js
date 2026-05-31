const {Schema, model} = require('mongoose');


const UserSchema = new Schema({
    name : {
        type : String,
        required : true,
    },
    age : {
        type : Number,
        min : 18,
        max : 65,
        required : true,
    },
    email : {
        type : String,
        unique : true,
        lowercase : true,
    },
    password : {
        type : String,
        required : true,
        minlength : 9,
    },
    isActive: {
        type : Boolean,
        default : true,
    },
    avatar : String,
}, {
    timestamps : true,
})

module.exports = model('users', UserSchema);