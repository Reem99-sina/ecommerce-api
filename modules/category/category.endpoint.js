const { roles } = require("../../Middleware/auth");



module.exports.endPoint = {
    addCategory: [roles.admin],
    update: [roles.admin],
    delete: [roles.admin, roles.user],
    like: [roles.admin, roles.user],
    wishlist:[roles.admin, roles.user],
    hiddenuser:[roles.admin,roles.user]
}