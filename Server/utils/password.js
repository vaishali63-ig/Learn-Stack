const becrypt = require("bcryptjs")

const hashPassword = async (password)=>{
    return becrypt.hash(password,12);
};

const comparePassword = async (password,hash)=>{
    becrypt.compare(password,hash);
}

module.exports = {
    hashPassword,
    comparePassword
};