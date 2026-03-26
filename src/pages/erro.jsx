import { useRouteError } from "react-router-dom";

export default function ErrorPage() {
    const error = useRouteError();
    console.log(error);

    return (
        <div id="error page">
            <h1>Error</h1>
            <p>{error.message}</p>

            <p> Sorry , an unexpected error has occurred.</p>
              <p>
               <div>
                <Link to="/">Go to Home Page</Link>
               </div>
              </p>
        </div>
    );
}