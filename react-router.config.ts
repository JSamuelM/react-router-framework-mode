import type { Config } from "@react-router/dev/config";

const testingArgsRoute = [...Array(151)].map((_, i) => {
  const id = i + 1;
  const names = ["Alice", "Bob", "Charlie", "David", "Eve"];
  const name = names[Math.floor(Math.random() * names.length)];
  const age = Math.floor(Math.random() * 50) + 18; // Random age between 18 and 69
  return `auth/testing-args/${id}/${name}/${age}`;
});


export default {
  // Config options...
  // Server-side render by default, to enable SPA mode set this to `false`
  ssr: true,

  async prerender() {
    return [
      '/auth/login',
      '/auth/register',
      '/auth/testing',

      // products
      '/products/iphone',
      '/products/macbook',
      '/products/ipad',
      '/products/airpods',

      ...testingArgsRoute
    ]
  },
} satisfies Config;
