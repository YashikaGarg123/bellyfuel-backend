
// // const mongoose = require('mongoose');
// // const { Schema } = mongoose; // Correct capitalization

// // const UserSchema = new Schema({
// //     name: {
// //         type: String,
// //         required: true
// //     },
// //     location: {
// //         type: String,
// //         required: true
// //     },
// //     email: {
// //         type: String,
// //         required: true
// //     },
// //     password: {
// //         type: String,
// //         required: true
// //     },
// //     date: {
// //         type: Date,
// //         default: Date.now
// //     }
// // });

// // module.exports = mongoose.model('User', UserSchema);
// const mongoose = require('mongoose');
// const { Schema } = mongoose;

// const UserSchema = new Schema({
//     name: {
//         type: String,
//         required: true
//     },
//     location: {
//         type: String,
//         required: true
//     },
//     email: {
//         type: String,
//         required: true,
//         unique: true,   // ✅ ensures no duplicate emails
//         lowercase: true // ✅ stores email in lowercase
//     },
//     password: {
//         type: String,
//         required: true
//     },
//     date: {
//         type: Date,
//         default: Date.now
//     }
// });

// // ✅ This will avoid duplicate index errors if model is compiled multiple times
// module.exports = mongoose.models.User || mongoose.model('User', UserSchema);
const mongoose = require('mongoose');
const { Schema } = mongoose;

const UserSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    location: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true   // ✅ ensures no duplicate emails in DB
    },
    password: {
        type: String,
        required: true
    },
    date: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('User', UserSchema);
