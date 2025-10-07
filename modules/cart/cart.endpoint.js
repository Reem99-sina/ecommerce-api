const { roles } = require("../../Middleware/auth");



module.exports.endPoint = {
    addCart: [roles.admin,roles.user],
    getAllCarts: [roles.admin, roles.user],
    getCartById: [roles.admin, roles.user],
    updateCart: [roles.admin, roles.user],
    deleteCart: [roles.admin, roles.user],
}