const User = require("../Models/UserSchema")
const jwt = require("jsonwebtoken")

const register = (req, res) => {
    let data = new User({
        name: req.body.name,
        email: req.body.email,
        password: req.body.password,
        role: req.body.role,
        address: req.body.address
    })

    User.findOne({ email: req.body.email })
        .then((existingUser) => {
            if (existingUser) {
                return res.json({
                    msg: "User already exists"
                });
            }
            data.save()
                .then((result) => {
                    res.json({
                        msg: "Registered Successfully",
                        user: result
                    })
                })
        })
        .catch((error) => {
            res.json({
                err: error
            })
        })
}

const login = (req, res) => {
    User.findOne({ email: req.body.email })
        .then((user) => {
            if (!user) {
                return res.json({
                    msg: "User not found"
                })
            }
            if (user.password !== req.body.password) {
                return res.json({
                    msg: "Wrong Password"
                })
            }
            const token = jwt.sign(
                {
                    id: user._id,
                    role: user.role
                },
                "secretkey"
            )
            res.json({
                msg: "Login Success",
                token: token,
                user: {
                    name: user.name,
                    email: user.email,
                    role: user.role
                }
            })
        })
        .catch((error) => {
            res.json({
                err: error
            })
        })
}

const getUsers = (req, res) => {
    User.find()
        .then((users) => {
            res.json({
                users: users
            })
        })
        .catch((error) => {
            res.json({
                err: error
            })
        })
}

const getUserById = (req, res) => {
    User.findById(req.params.id)
        .then((user) => {
            if (!user) {
                return res.json({
                    msg: "User not found"
                })
            }
            res.json({
                user: user
            })
        })
        .catch((error) => {
            res.json({
                err: error
            })
        })
}

const updateUser = (req, res) => {
    User.findByIdAndUpdate(req.params.id, req.body, { new: true })
        .then((user) => {
            if (!user) {
                return res.json({
                    msg: "User not found"
                })
            }
            res.json({
                msg: "User updated successfully",
                user: user
            })
        })
        .catch((error) => {
            res.json({
                err: error
            })
        })
}

const deleteUser = (req, res) => {
    User.findByIdAndDelete(req.params.id)
        .then((user) => {
            if (!user) {
                return res.json({
                    msg: "User not found"
                })
            }
            res.json({
                msg: "User deleted successfully",
                user: user
            })
        })
        .catch((error) => {
            res.json({
                err: error
            })
        })
}

module.exports = { register, login, getUsers, getUserById, updateUser, deleteUser }