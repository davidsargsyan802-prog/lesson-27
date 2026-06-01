const bcrypt = require('bcryptjs');

class AuthService {
    constructor(model){
        this.model = model
    }

    async GetHomePage(){
        const user = await this.model.users.findOne({ isActive : true });
        return user
    }

    async PostRegInfo(body, file){
        
        const hashed = await bcrypt.hash(body.password, 10)

        const newUser = await this.model.users.create({
            ...body,
            password: hashed,
            avatar: file ? '/uploads/' + file.filename : null
        });
        return newUser;
    }

    async PostLoginInfo(body){
        const user = await this.model.users.findOne({ email: body.email });
        
        if (!user) {
            throw new Error('User not found');
        }
    
        const isMatch = await bcrypt.compare(body.password, user.password);
    
        if (!isMatch) {
            throw new Error('Wrong password');
        }
    
        await this.model.users.findByIdAndUpdate(user._id, {
            isActive: true
        });
    
        return user;
    }

    async PostLogoutInfo(){
        const user = await this.model.users.findOneAndUpdate({ isActive : true }, { $set: { isActive : false } }, { new : true });
        return user;
    }
}

module.exports = AuthService;