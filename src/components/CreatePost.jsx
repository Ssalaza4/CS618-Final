import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../contexts/AuthContext.jsx";
import { createPost } from "../api/posts.js";
export function CreatePost() {
  const [title, setTitle] = useState("");
  const [contents, setContents] = useState("");
  const [instructions, setInstructions] = useState("");
  const [image, setImage] = useState("");
  const [token] = useAuth();
  // REMOVE author
  const queryClient = useQueryClient();
  const createPostMutation = useMutation({
    mutationFn: () =>
      createPost(token, { title, contents, instructions, image }), // REMOVE AUTHOR & ADDED RECIPE CHANGES
    onSuccess: () => queryClient.invalidateQueries(["posts"]),
  });
  const handleSubmit = (e) => {
    e.preventDefault();
    createPostMutation.mutate();
  };
  if (!token) return <div>Please log in to add recipes.</div>;
  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="create-title">Recipe Name: </label>
        <input
          type="text"
          name="create-title"
          id="create-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>
      <br />
      <div>
        <label htmlFor="ingredients">Ingredients: </label>
        <textarea
          id="ingredients"
          value={contents}
          onChange={(e) => setContents(e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="instructions">Cooking Instructions: </label>
        <textarea
          id="instructions"
          value={instructions}
          onChange={(e) => setInstructions(e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="image">Recipe Image: </label>
        <input
          id="image"
          type="text"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          placeholder="Enter image URL"
        />
      </div>
      <br />
      <br />
      <input
        type="submit"
        value={createPostMutation.isPending ? "Creating...." : "Create"}
        disabled={!title}
      />
      {createPostMutation.isSuccess ? (
        <>
          <br />
          Recipe added successfully!
        </>
      ) : null}
    </form>
  );
}
