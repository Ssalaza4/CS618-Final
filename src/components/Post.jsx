import PropTypes from "prop-types";
import { User } from "./User.jsx";

export function Post({ title, contents, author, instructions, image }) {
  return (
    <article>
      <h3>{title}</h3>
      {image && <img src={image} alt={title} width="250" />}
      <h4>Ingredients</h4>
      <div>{contents}</div>
      <h4>Instructions</h4>
      <div>{instructions}</div>
      {author && (
        <em>
          <br />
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
};
