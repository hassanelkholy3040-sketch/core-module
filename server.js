
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const filePath = path.join(__dirname, "users.json");

// Read users from JSON file
function readUsers() {
    const data = fs.readFileSync(filePath, {
        encoding: "utf-8"
    });

    return JSON.parse(data);
}

// Write users to JSON file
function writeUsers(users) {
    fs.writeFileSync(
        filePath,
        JSON.stringify(users, null, 2),
        { encoding: "utf-8" }
    );
}

// Send response
function sendResponse(res, statusCode, data) {
    res.statusCode = statusCode;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify(data));
}

const server = http.createServer((req, res) => {
    const { method, url } = req;

    // -------------------------------------
    // Q1: POST /user
    // Create a new user
    // -------------------------------------


    if (method === "POST" && url === "/user") {
        let body = "";

        req.on("data", (chunk) => {
            body += chunk;
        });

        req.on("end", () => {
            const data = JSON.parse(body);
            const users = readUsers();

            for (const id in users) {
                if (users[id].email === data.email) {
                    return sendResponse(res, 400, {
                        message: "Email already exists."
                    });
                }
            }

            let newId = 1;

            for (const id in users) {
                if (Number(id) >= newId) {
                    newId = Number(id) + 1;
                }
            }

            users[newId] = {
                id: newId,
                name: data.name,
                age: data.age,
                email: data.email
            };

            writeUsers(users);

            sendResponse(res, 201, {
                message: "User added successfully."
            });
        });

        return;
    }

    // -------------------------------------
    // Q2: PATCH /user/:id
    // Update an existing user
    // -------------------------------------

    if (method === "PATCH" && url.startsWith("/user/")) {
        const id = url.split("/")[2];

        let body = "";

        req.on("data", (chunk) => {
            body += chunk;
        });

        req.on("end", () => {
            const data = JSON.parse(body);
            const users = readUsers();

            if (!users[id]) {
                return sendResponse(res, 404, {
                    message: "User ID not found."
                });
            }

            if (data.name !== undefined) {
                users[id].name = data.name;
            }

            if (data.age !== undefined) {
                users[id].age = data.age;
            }

            if (data.email !== undefined) {
                users[id].email = data.email;
            }

            writeUsers(users);

            sendResponse(res, 200, {
                message: "User age updated successfully."
            });
        });

        return;
    }

    // -------------------------------------
    // Q3: DELETE /user/:id
    // Delete a user by ID
    // -------------------------------------

    if (method === "DELETE" && url.startsWith("/user/")) {
        const id = url.split("/")[2];
        const users = readUsers();

        if (!users[id]) {
            return sendResponse(res, 404, {
                message: "User ID not found."
            });
        }

        delete users[id];

        writeUsers(users);

        return sendResponse(res, 200, {
            message: "User deleted successfully."
        });
    }

    // -------------------------------------
    // Q4: GET /user
    // Get all users
    // -------------------------------------

    if (method === "GET" && url === "/user") {
        const users = readUsers();

        return sendResponse(res, 200, Object.values(users));
    }

    // -------------------------------------
    // Q5: GET /user/:id
    // Get user by ID
    // -------------------------------------

    if (method === "GET" && url.startsWith("/user/")) {
        const id = url.split("/")[2];
        const users = readUsers();

        if (!users[id]) {
            return sendResponse(res, 404, {
                message: "User not found."
            });
        }

        return sendResponse(res, 200, users[id]);
    }

    // Not Found
    sendResponse(res, 404, {
        message: "Not Found"
    });
});

server.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
