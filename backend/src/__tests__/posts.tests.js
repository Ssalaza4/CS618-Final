import mongoose from "mongoose";
import { describe, expect, test, beforeEach, beforeAll } from "@jest/globals";
import {
  createPost,
  listAllPosts,
  listPostsByAuthor,
  listPostsByTag,
  getPostById,
  updatePost,
  deletePost,
} from "../services/posts.js";
import { Post } from "../db/models/post.js";
import { createUser } from "../services/users.js";

let testUser = null;
//Remove old Sample posts with this one
let samplePosts = [];

beforeAll(async () => {
  testUser = await createUser({ username: "sample", password: "user" });
  samplePosts = [
    {
      title: "Salteñas",
      author: testUser._id,
      contents:
        "1 cup of Flour, beef, 5 potatoes potatoes, cup of peas, 2 eggs, 1 cup of aji amarillo",
      instructions: "Prepare the filling, chill, fill the dough and bake",
      image:
        "https://mission-food.com/wp-content/uploads/2024/01/Bolivian-Saltenas-de-Pollo-29.jpg",
      tags: ["bolivian", "pastry"],
    },
    {
      title: "Silpancho",
      author: testUser._id,
      contents: "Beef, 1 cup of rice, 3 potatoes, 2 eggs, 2 tomatoes, 2 onions",
      instructions: "Flatten the beef, coat with breadcrumbs and fry",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/5/5a/Silpancho.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
      tags: ["bolivian", "beef"],
    },
    {
      title: "Sopa de Maní",
      author: testUser._id,
      contents: "Peanuts, beef, potatoes, carrots, pasta",
      instructions: "Blend the peanuts and cook with beef and vegetables",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBWQXCs0gq3niL8OQMD9RFC4R2IsEe0xSOcWVdVuGdlg&s=10",
      tags: ["bolivian", "soup"],
    },
  ];
});

let createdSamplePosts = [];
beforeEach(async () => {
  await Post.deleteMany({});
  createdSamplePosts = [];
  for (const post of samplePosts) {
    const createdPost = new Post(post);
    createdSamplePosts.push(await createdPost.save());
  }
});
//Getting Posts Test
describe("getting a post", () => {
  test("should return the full post", async () => {
    const post = await getPostById(createdSamplePosts[0]._id);
    expect(post.toObject()).toEqual(createdSamplePosts[0].toObject());
  });
  test("should fail if the id does not exist", async () => {
    const post = await getPostById("000000000000000000000000");
    expect(post).toEqual(null);
  });
});

//Updating Posts Test
describe("updating posts", () => {
  test("should update the specified property", async () => {
    await updatePost(testUser._id, createdSamplePosts[0]._id, {
      contents: "some change",
    });
    const updatedPost = await Post.findById(createdSamplePosts[0]._id);
    expect(updatedPost.contents).toEqual("some change");
  });
  test("should not update other properties", async () => {
    await updatePost(testUser._id, createdSamplePosts[0]._id, {
      contents: "some change",
    });
    const updatedPost = await Post.findById(createdSamplePosts[0]._id);
    expect(updatedPost.title).toEqual("Salteñas");
  });
  test("should update the updatedAt timestamp", async () => {
    await updatePost(testUser._id, createdSamplePosts[0]._id, {
      contents: "some change",
    });
    const updatedPost = await Post.findById(createdSamplePosts[0]._id);
    expect(updatedPost.updatedAt.getTime()).toBeGreaterThan(
      createdSamplePosts[0].updatedAt.getTime(),
    );
  });
  test("should fail if the id does not exist", async () => {
    const post = await updatePost(testUser._id, "000000000000000000000000", {
      contents: "some change",
    });
    expect(post).toEqual(null);
  });
});

//Deleting posts tests
describe("deleting posts", () => {
  test("should remove the post from the database", async () => {
    const result = await deletePost(testUser._id, createdSamplePosts[0]._id);
    expect(result.deletedCount).toEqual(1);
    const deletedPost = await Post.findById(
      testUser._id,
      createdSamplePosts[0]._id,
    );
    expect(deletedPost).toEqual(null);
  });
  test("should fail if the id does not exist", async () => {
    const result = await deletePost("000000000000000000000000");
    expect(result.deletedCount).toEqual(0);
  });
});

//Listing Posts Test
describe("listing posts", () => {
  test("should return all posts", async () => {
    const posts = await listAllPosts();
    expect(posts.length).toEqual(createdSamplePosts.length);
  });
  test("should return posts sorted by creation date descending by default", async () => {
    const posts = await listAllPosts();
    const sortedSamplePosts = createdSamplePosts.sort(
      (a, b) => b.createdAt - a.createdAt,
    );
    expect(posts.map((post) => post.createdAt)).toEqual(
      sortedSamplePosts.map((post) => post.createdAt),
    );
  });
  test("should take into account provided sorting options", async () => {
    const posts = await listAllPosts({
      sortBy: "updatedAt",
      sortOrder: "ascending",
    });
    const sortedSamplePosts = createdSamplePosts.sort(
      (a, b) => a.updatedAt - b.updatedAt,
    );
    expect(posts.map((post) => post.updatedAt)).toEqual(
      sortedSamplePosts.map((post) => post.updatedAt),
    );
  });
  test("should be able to filter posts by author", async () => {
    const posts = await listPostsByAuthor(testUser.username);
    expect(posts.length).toBe(3);
  });
  test("should be able to filter posts by tag", async () => {
    const posts = await listPostsByTag("soup");
    expect(posts.length).toBe(1);
  });
});

//Creating Posts Test
describe("creating posts", () => {
  test("with all parameters should succeed", async () => {
    const post = {
      title: "Falso Conejo",
      contents: "Beef, breadcrumbs, onions, tomatoes, aji colorado",
      instructions: "Flatten the beef, fry and simmer in the sauce",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmq0w6aOYZV-StuwRPI0IbFY1LqicN0V1O888tosS5gw&s=10",
      tags: ["bolivian", "beef"],
    };
    const createdPost = await createPost(testUser._id, post);
    expect(createdPost._id).toBeInstanceOf(mongoose.Types.ObjectId);
    const foundPost = await Post.findById(createdPost._id);
    expect(foundPost).toEqual(expect.objectContaining(post));
    expect(foundPost.createdAt).toBeInstanceOf(Date);
    expect(foundPost.updatedAt).toBeInstanceOf(Date);
  });
  test("without title should fail", async () => {
    const post = {
      contents: "Post with no title",
      tags: ["empty"],
    };
    try {
      await createPost(testUser._id, post);
    } catch (err) {
      expect(err).toBeInstanceOf(mongoose.Error.ValidationError);
      expect(err.message).toContain("`title` is required");
    }
  });
  test("with minimal parameters should succeed", async () => {
    const post = {
      title: "Only a title",
    };
    const createdPost = await createPost(testUser._id, post);
    expect(createdPost._id).toBeInstanceOf(mongoose.Types.ObjectId);
  });
});
