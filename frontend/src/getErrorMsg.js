export default function getErrorMessage(error) {
  if (!error.response) return "Network error. Please try again.";

  const data = error.response.data;

  if (Array.isArray(data.detail)) {
    return data.detail.map(err => err.msg).join(", ");
  }

  if (typeof data.detail === "string") {
    return data.detail;
  }

  return "Something went wrong.";
}
