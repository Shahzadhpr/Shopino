import { Link } from "react-router";

// Cart item title linking back to the product page.
const Title = ({ text, productId }) => (
  <h2 className="line-clamp-2 text-base leading-7 font-semibold text-ink">
    <Link to={`/product/${productId}`} className="transition-colors hover:text-brand-700">
      {text}
    </Link>
  </h2>
);

export default Title;
