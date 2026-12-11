import mongoose, { Schema } from "mongoose";
import bcrypt from 'bcrypt';

const userSchema = new Schema({
    name: {
        type: String
    },
    email: {
        type: String,
        required: true,
        lowercase: true,
        unique: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    }
}, { timestamps: true });

userSchema.pre('save', async function () {
    if (!this.isModified(this.password)) {
        return;
    }
    this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.comparePassword = async function (enteredPass: string) {
    return bcrypt.compare(enteredPass, this.password);
}

export const User = mongoose.model("User", userSchema);

export type UserType = mongoose.InferSchemaType<typeof userSchema>