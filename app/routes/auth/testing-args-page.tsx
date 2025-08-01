import { Link } from "react-router";
import type { Route } from "./+types/testing-args-page";
import { sleep } from "~/lib/sleep";

export function headers() {
  return {
    "X-Stretchy-Pants": "its for fun",
    "Cache-Control": "max-age=300, s-maxage=3600",
  };
}

export function links() {
  return [
    // {
    //   rel: "icon",
    //   href: "/favicon.png",
    //   type: "image/png",
    // },
    // {
    //   rel: "stylesheet",
    //   href: "https://example.com/some/styles.css",
    // },
    // {
    //   rel: "preload",
    //   href: "/images/banner.jpg",
    //   as: "image",
    // },
  ];
}

export async function loader({ params }: Route.LoaderArgs) {
  console.log({ params });
  return { hola: "mundo" };
}

export async function clientLoader({ params }: Route.ClientLoaderArgs) {
  console.log({ params});
  

  await sleep(1500);
  return { hola: "mundo" };
}

export function HydrateFallback() {
  return <p>Loading Game...</p>;
}

clientLoader.hydrate = true as const;

export default function TestingArgsPage({
  loaderData,
  actionData,
  params,
  matches,
}: Route.ComponentProps) {
  const { id, name, age } = params;

  console.log({ id, name, age });
  console.log('Componente creado');
  
  
  return (
    <div>
      <title>Support Chat</title>
      <meta property="og:title" content="Support Chat" />
      <meta
        name="description"
        content="Support Chat - A page for testing route arguments"
      />
      {/* The rest of your route content... */}
      <h1 className="font-bold text-4xl">Name: { name }</h1>
      <h1 className="font-bold text-3xl">Age { age }</h1>
      <h1 className="font-bold text-2xl">Id: { id }</h1>
      <p>Loader Data: {JSON.stringify(loaderData)}</p>
      <p>Action Data: {JSON.stringify(actionData)}</p>
      <p>Route Parameters: {JSON.stringify(params)}</p>
      <p>Matched Routes: {JSON.stringify(matches)}</p>

      <Link to="/auth/testing" className="text-blue-500 underline text-2xl">
        Testing
      </Link>
    </div>
  );
}
