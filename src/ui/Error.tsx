import { useNavigate, useRouteError } from "react-router-dom";
import LinkButton from "./LinkButton";

function Error() {
  const navigate = useNavigate();
  const error = useRouteError();

  let message = "Unknown error";
  if (error && typeof error === "object" && "data" in error) {
    message = (error as any).data;
  } else if (error && typeof error === "object" && "message" in error) {
    message = (error as any).message;
  }

  return (
    <div>
      <h1>Something went wrong 😢</h1>
      <p>{message}</p>
      <LinkButton to="-1">&larr; Go back</LinkButton>
    </div>
  );
}

export default Error;
