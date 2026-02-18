import Spinner from "./Spinner";

function Button({ children, loading, ...props }) {
  return (
    <button disabled={loading || props.disabled} {...props}>
      {loading ? <Spinner /> : children}
    </button>
  );
}

export default Button;
