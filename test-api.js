// TEST API ENDPOINTS
// Run: node test-api.js 

import http from "http";

// Helper function to make requests
function makeRequest(method, path, data = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: "localhost",
      port: 3000,
      path: path,
      method: method,
      headers: {
        "Content-Type": "application/json"
      }
    };

    const req = http.request(options, (res) => {
      let body = "";

      res.on("data", (chunk) => (body += chunk));

      res.on("end", () => {
        resolve({
          status: res.statusCode,
          body: JSON.parse(body || "{}")
        });
      });
    });

    req.on("error", reject);

    if (data) {
      req.write(JSON.stringify(data));
    }

    req.end();
  });
}

// Test sequence
async function runTests() {
  try {
    console.log("🔍 GET all events");
    console.log(await makeRequest("GET", "/api/events"));

    console.log("\n➕ CREATE event");
    console.log(
      await makeRequest("POST", "/api/events", {
        title: "AI Conference",
        date: "2026-06-01",
        location: "Tunis",
        capacity: 50
      })
    );

    console.log("\n🔍 GET event by ID");
    console.log(await makeRequest("GET", "/api/events/1"));

    console.log("\n✏ UPDATE event");
    console.log(
      await makeRequest("PUT", "/api/events/1", {
        title: "Updated Event"
      })
    );

    console.log("\n🗑 DELETE event");
    console.log(await makeRequest("DELETE", "/api/events/1"));
  } catch (error) {
    console.error("❌ Test failed:", error);
  }
}

runTests();