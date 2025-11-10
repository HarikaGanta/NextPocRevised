import GoogleProvider from "next-auth/providers/google";

const clientId = process.env.GOOGLE_CLIENT_ID;
if (!clientId) {
  throw new Error("GOOGLE_CLIENT_ID environment variable is not set.");
}
const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
if (!clientSecret) {
  throw new Error("GOOGLE_CLIENT_SECRET environment variable is not set.");
}

export const googleProvider = GoogleProvider({
  clientId,
  clientSecret,
});
