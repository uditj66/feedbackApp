import mongoose, { Schema, Document, models, model } from "mongoose";

export interface Message extends Document {
  content: string;
  createdAt: Date;
}

export interface User extends Document {
  username: string;
  email: string;
  password: string;
  verifyCode: string;
  verifyCodeExpiry: Date;
  isVerified: boolean;
  isAcceptingMessages: boolean;
  messages: Message[];
}

const MessageSchema: Schema<Message> = new Schema({
  content: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    required: true,
    default: Date.now,
  },
});

const UserSchema: Schema<User> = new Schema({
  username: {
    required: [true, "username is required"],
    type: String,
    unique: true,
    trim: true,
  },
  email: {
    required: [true, "email is required"],
    type: String,
    unique: true,
    match:[/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,'please enter a valid E-mail address'
  ],
  },
  password: {
    required: [true, "password is required"],
    type: String,
  },
  verifyCode: {
    required: [true, "verification-code is required"],
    type: String,
  },
  verifyCodeExpiry: {
    required: true,
    type: Date,
  },
  isVerified: {
    required: true,
    type: Boolean,
    default: false,
  },
  isAcceptingMessages: {
    required: true,
    type: Boolean,
    default: true,
  },
  messages: [MessageSchema],
});

const UserModel =
  (models.User as mongoose.Model<User>) || model<User>("User", UserSchema);
export default UserModel;
