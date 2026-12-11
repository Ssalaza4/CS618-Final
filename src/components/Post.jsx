import PropTypes from "prop-types";
import { User } from "./User.jsx";
import { Link } from "react-router-dom";
import slug from "slug";
import { useMutation as useGraphQLMutation } from "@apollo/client/react/index.js";
import { LIKE_POST } from "../api/graphql/posts.js";
import { useAuth } from "../contexts/AuthContext.jsx";

export function Post({
  title,
  contents,
  author,
  instructions,
  image,
  id,
  likes = 0,
  fullPost = false,
}) {
  const [token] = useAuth();

  const [likePost, { loading }] = useGraphQLMutation(LIKE_POST, {
    variables: { postId: id },
    context: { headers: { Authorization: `Bearer ${token}` } },
  });

  return (
    <article>
      {fullPost ? (
        <h3>{title}</h3>
      ) : (
        <Link to={`/posts/${id}/${slug(title)}`}>
          <h3>{title}</h3>
        </Link>
      )}
      {image && <img src={image} alt={title} width="250" />}
      {fullPost && (
        <>
          <h4>Ingredients</h4>
          <div>{contents}</div>
          <h4>Instructions</h4>
          <div>{instructions}</div>
        </>
      )}
      {author && (
        <em>
          {fullPost && <br />}
          Written by <User {...author} />
        </em>
      )}
      <div>
        <button onClick={() => likePost()} disabled={!token || loading}>
          Like
        </button>
        <span> {likes ?? 0} likes</span>
      </div>
    </article>
  );
}

Post.propTypes = {
  title: PropTypes.string.isRequired,
  contents: PropTypes.string,
  author: PropTypes.shape(User.propTypes),
  instructions: PropTypes.string,
  image: PropTypes.string,
  id: PropTypes.string.isRequired,
  likes: PropTypes.number,
  fullPost: PropTypes.bool,
};
