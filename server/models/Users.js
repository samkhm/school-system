const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({

    // student info

    email: { type: String, required: true, unique: true},
    first_name : { type: String, required: true},
    middle_name : String,
    last_name : { type: String, required: true},
    gender : { type: String, required: true},
    date_of_birth : String,
    image: String,
    imagePublicId: String,


    // admission info
    date_of_admission: String,
    admission_number: { type : String, unique: true},
    admited: { type: Boolean, default: false},


    // guardian info

    guardian_first_name: String,
    guardian_last_name: String,
    guardian_phone: String,

    role: { type: String, enum: ['student', 'tutor', 'admin', 'guardian', 'superadmin'],
         default:"student", required: true},

    password: { type: String, required: true}

}, {
    timestamps: true,
});

module.exports = mongoose.model("User", userSchema);