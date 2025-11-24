 
import { Link } from "react-router-dom";
import ArrowRightIcon from "../Icon/ArrowRight"; 

const BlogCard = ({ post }: any) => {
  return (
    <div>
      <div className="single-post-item">
        <div className="post-thumbnail">
          <img src={post?.image} alt="" />
        </div>
        <div className="post-content">
          <div className="post-meta">
            <div className="post-category">
              <Link to="">{post?.category}</Link>
            </div>
            <div className="post-date">{post?.date}</div>
          </div>
          <Link to={post?.link}>
            <h3 className="entry-title">{post?.title}</h3>
          </Link>
          <p>{post?.description}</p>
          <Link className="post-read-more" to={post?.link}>
            <ArrowRightIcon />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
