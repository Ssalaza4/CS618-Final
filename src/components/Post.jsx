import PropTypes from "prop-types";
import { User } from "./User.jsx";
import { Link } from "react-router-dom";
import slug from "slug";

export function Post({
  title,
  contents,
  author,
  instructions,
  image,
  _id,
  fullPost = false,
}) {
  return (
    <article>
      {fullPost ? (
        <h3>{title}</h3>
      ) : (
        <Link to={`/posts/${_id}/${slug(title)}`}>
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
          Written by <User id={author} />
        </em>
      )}
    </article>
  );
}

Post.propTypes = {
  title: PropTypes.string.isRequired,
  contents: PropTypes.string,
  author: PropTypes.string,
  instructions: PropTypes.string,
  image: PropTypes.string,
  _id: PropTypes.string.isRequired,
  fullPost: PropTypes.bool,
};
