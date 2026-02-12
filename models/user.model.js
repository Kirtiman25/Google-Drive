const mongooes=require('mongoose')

const userSchema =new mongooes.Schema({
    username : {
        type: String,
        required :true,
        trim:true,
        unique:true,
        lowercase:true
    },
        email: {
        type: String,
        required :true,
        trim:true,
        unique:true,
        
    },
        password: {
        type: String,
        required :true,
        trim:true,
        unique:true,
    
    }
})

const userModel = mongooes.model('User',userSchema);
module.exports = userModel;
