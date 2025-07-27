import { NavLink } from "react-router";
import type { Route } from "./+types/testing-page";

export async function loader() {
  console.log("Hello from the loader! - server");
  return { message: "Hello from the loader! - server" };
}

export async function clientLoader({ serverLoader }: Route.ClientLoaderArgs) {
  console.log("Hello from the client loader! - client");
  // call the server loader
  const serverData = await serverLoader();
  // And/or fetch data on the client
  

  return { message: "Hello from the client loader! - client", serverData: serverData };
}


export default function MyRouteComponent({
  loaderData,
  actionData,
  params,
  matches,
}: Route.ComponentProps) {
  return (
    <div>
      <h1 className="font-bold text-2xl">Testing Page</h1>
      <p>Loader Data: {JSON.stringify(loaderData)}</p>
      <p>Action Data: {JSON.stringify(actionData)}</p>
      <p>Route Parameters: {JSON.stringify(params)}</p>
      <p>Matched Routes: {JSON.stringify(matches)}</p>

      <NavLink to="/auth/testing-args/ABC-123/Juan/25" className={({ isPending }) => isPending ? "text-red-500 underline text-2xl" : "text-blue-500 underline text-2xl"}>
        Testing Args
      </NavLink>
    </div>
  );
}
