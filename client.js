const http = require("http");

const getArtefactAsync = (url = "http://localhost:3000") =>
  new Promise((resolve, reject) => {
    http
      .get(url, (response) => {
        if (response.statusCode === 200) {
          let data = "";
          response.on("data", (chunk) => (data += chunk));
          response.on("end", () => resolve(data));
        } else {
          reject(new Error(`Error download, status: ${response.statusCode}`));
        }
      })
      .on("error", reject);
  });

// getArtefactAsync().then((result) => console.log(result));

const syncHttpRequest = require("sync-request");

const getArtefactSync = (url = "http://localhost:3000") => {
  try {
    const response = syncHttpRequest("GET", url);
    return {
      statusCode: response.statusCode,
      headers: response.headers,
      body: response.getBody("utf8"),
    };
  } catch (error) {
    throw new Error(`HTTP request failed: ${error.message}`);
  }
};

try {
  const result = getArtefactSync();
  console.log("Status:", result.statusCode);
  console.log("Body:", result.body);
} catch (error) {
  console.error("Error:", error);
}
