export default {
  async fetch(request, env) {

    const apiKey = env.EMAIL_API_KEY;

    // Your server-side functionality goes here

    return new Response("API is working");
  }
};