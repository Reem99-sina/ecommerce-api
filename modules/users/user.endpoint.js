const { roles } = require("../../Middleware/auth");


module.exports.endPoint = {
    userProfile: [roles.admin, roles.user],

}