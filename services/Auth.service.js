class AuthService {
    constructor(model){
        this.model = model
    }

    async GetHomePage(){
        const user = await this.model.users.findOne({ isActive : true });
        return user
    }
}

module.exports = AuthService;