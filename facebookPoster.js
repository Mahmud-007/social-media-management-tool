const axios = require("axios");
const dotenv = require("dotenv");

dotenv.config();

const PAGE_ID = process.env.PAGE_ID
const ACCESS_TOKEN = process.env.ACCESS_TOKEN

if (!PAGE_ID || !ACCESS_TOKEN) {
  throw new Error("⚠️ Missing PAGE_ID or ACCESS_TOKEN in .env");
}

/**
 * Create or schedule a post
 */
async function createPost(message, scheduledTime) {
  const url = `https://graph.facebook.com/${PAGE_ID}/feed`;

  const payload = {
    message,
    access_token: ACCESS_TOKEN,
  };

  // If scheduled
  if (scheduledTime) {
    payload.published = false;
    payload.scheduled_publish_time = scheduledTime;
  }

  const response = await axios.post(url, payload);
  console.log("✅ Post created:", response.data);

  return response.data.id; // post_id
}

/**
 * Add a comment to a post
 */
async function addComment(postId, comment) {
  const url = `https://graph.facebook.com/${postId}/comments`;

  const payload = {
    message: comment,
    access_token: ACCESS_TOKEN,
  };

  const response = await axios.post(url, payload);
  console.log("💬 Comment added:", response.data);
}

/**
 * Example usage
 */
async function main() {
  try {
    // Post now (or schedule by passing a timestamp)
    const postId = await createPost("Inside the raid: How a monthslong federal immigration operation led to 475 arrests at a Hyundai plant in Georgia. Details in the link");

    // Wait 2 seconds then add comment (simulate "first comment")
    setTimeout(async () => {
      await addComment(postId, "https://edition.cnn.com/2025/09/06/us/georgia-hyundai-plant-raid-timeline");
    }, 2000);

  } catch (err) {
    console.error("❌ Error:", err.response?.data || err.message);
  }
}

main();
