const { roles } = require("../../Middleware/auth");



module.exports.endPoint = {
    add: [roles.admin,roles.user],
    getAll: [roles.admin, roles.user],
    getById: [roles.admin, roles.user],
    updateCart: [roles.admin, roles.user],
    deleteCart: [roles.admin, roles.user],
}