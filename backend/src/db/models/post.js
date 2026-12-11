import mongoose, { Schema } from "mongoose";

const postSchema = new Schema(
  {
    title: { type: String, required: true },
    author: { type: Schema.Types.ObjectId, ref: "user", required: true },
    contents: String,
    tags: [String],
    instructions: String,
    image: String,
    likes: { type: Number, default: 0 },
  },
  { timestamps: true },
);
export const Post = mongoose.model("post", postSchema);

// project changes: have added instructions and image to capture recipe changes
