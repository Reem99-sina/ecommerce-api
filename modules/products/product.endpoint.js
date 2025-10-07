const { roles } = require("../../Middleware/auth");


module.exports.endPoint = {
    addProduct: [roles.admin],
    updateProduct: [roles.admin],
    delete: [roles.admin, roles.user],
    like: [roles.admin, roles.user],
    wishlist:[roles.admin, roles.user],
    hiddenuser:[roles.admin,roles.user]
}