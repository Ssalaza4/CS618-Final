import { useState } from "react";
import { useMutation as useGraphQLMutation } from "@apollo/client/react/index.js";
import {
  CREATE_POST,
  GET_POSTS,
  GET_POSTS_BY_AUTHOR,
} from "../api/graphql/posts.js";
import { useAuth } from "../contexts/AuthContext.jsx";
import { Link } from "react-router-dom";
import slug from "slug";

export function CreatePost() {
  const [title, setTitle] = useState("");
  const [contents, setContents] = useState("");
  const [instructions, setInstructions] = useState("");
  const [image, setImage] = useState("");
  const [token] = useAuth();
  const [createPost, { loading, data }] = useGraphQLMutation(CREATE_POST, {
    variables: { title, contents, instructions, image },
    context: { headers: { Authorization: `Bearer ${token}` } },
    refetchQueries: [GET_POSTS, GET_POSTS_BY_AUTHOR],
  });
  const handleSubmit = (e) => {
    e.preventDefault();
    createPost();
  };
  if (!token) return <div>Please log in to create new recipes.</div>;

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="create-title">Recipe Title: </label>
        <input
          type="text"
          name="create-title"
          id="create-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>
      <br />
      <label htmlFor="create-contents">Ingredients:</label>
      <br />
      <textarea
        id="create-contents"
        value={contents}
        onChange={(e) => setContents(e.target.value)}
      />
      <br />
      <label htmlFor="create-instructions">Instructions:</label>
      <br />
      <textarea
        id="create-instructions"
        value={instructions}
        onChange={(e) => setInstructions(e.target.value)}
      />
      <br />
      <label htmlFor="create-image">Image URL: </label>
      <input
        id="create-image"
        type="text"
        value={image}
        onChange={(e) => setImage(e.target.value)}
      />
      <br />
      <br />
      <input
        type="submit"
        value={loading ? "Creating...." : "Create"}
        disabled={!title || loading}
      />
      {data?.createPost ? (
        <>
          <br />
          Post{" "}
          <Link
            to={`/posts/${data.createPost.id}/${slug(data.createPost.title)}`}
          >
            {data.createPost.title}
          </Link>{" "}
          created successfully!
        </>
      ) : null}
    </form>
  );
}
