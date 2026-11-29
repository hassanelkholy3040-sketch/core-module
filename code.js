const path = require("node:path");

function showPaths() {
    console.log({
        File: __filename,
        Dir: __dirname
    });
}

showPaths();
//2- ---------------------------------------------
const path = require("node:path");

function getFileName(filePath) {
    return path.basename(filePath);
}

console.log(getFileName("/user/files/report.pdf"));
//3- ---------------------------------------------
const path = require("node:path");

function buildPath(obj) {
    return path.format(obj);
}

console.log(buildPath({
    dir: "/folder",
    name: "app",
    ext: ".js"
}));
//4- ---------------------------------------------
const path = require("node:path");

function getExtension(filePath) {
    return path.extname(filePath);
}

console.log(getExtension("/docs/readme.md"));
//5- ---------------------------------------------
const path = require("node:path");

function parsePath(filePath) {
    const result = path.parse(filePath);

    return {
        Name: result.name,
        Ext: result.ext
    };
}

console.log(parsePath("/home/app/main.js"));
//6- ---------------------------------------------
const path = require("node:path");

function checkAbsolute(filePath) {
    return path.isAbsolute(filePath);
}

console.log(checkAbsolute("/home/user/file.txt"));
//7- ---------------------------------------------
const path = require("node:path");

function joinSegments(...segments) {
    return path.join(...segments);
}

console.log(joinSegments("src", "components", "App.js"));
//8- ---------------------------------------------
const path = require("node:path");

function resolvePath(filePath) {
    return path.resolve(filePath);
}

console.log(resolvePath("./index.js"));
//9- --------------------------------------------
const path = require("node:path");

function joinTwoPaths(path1, path2) {
    return path.join(path1, path2);
}

console.log(joinTwoPaths("/folder1", "folder2/file.txt"));
//10- --------------------------------------
const fs = require("node:fs");

function deleteFile(filePath) {
    fs.unlink(filePath, (err) => {
        if (err) {
            console.log("Error from file", err);
        } else {
            console.log("The file.txt is deleted.");
        }
    });
}

deleteFile("/path/to/file.txt");
//11- ---------------------------------------------
const fs = require("node:fs");

function createFolder() {
    fs.mkdirSync("./newFolder", { recursive: true });
    console.log("Success");
}

createFolder();
//12- ---------------------------------------------
const EventEmitter = require("node:events");

const emitter = new EventEmitter();

emitter.on("start", () => {
    console.log("Welcome event triggered!");
});

emitter.emit("start");
//13- ---------------------------------------------
const EventEmitter = require("node:events");

const emitter1 = new EventEmitter();

emitter1.on("login", (username) => {
    console.log(`User logged in: ${username}`);
});

emitter1.emit("login", "Ahmed");
//14- ---------------------------------------------
const fs = require("node:fs");

function readFileData(filePath) {
    const data = fs.readFileSync(filePath, {
        encoding: "utf-8",
        flag: "r"
    });

    console.log(data);
}

readFileData("./notes.txt");
//15- ---------------------------------------------
const fs = require("node:fs");

function writeFileData(filePath, content) {
    fs.writeFile(filePath, content, (err) => {
        if (err) {
            console.log(err);
        } else {
            console.log("done");
        }
    });
}

writeFileData("./async.txt", "Async save");
//16- ---------------------------------------------
const fs = require("node:fs");

function checkExists(filePath) {
    return fs.existsSync(filePath);
}

console.log(checkExists("./notes.txt"));
//17- ---------------------------------------------
const os = require("node:os");

function getOS() {
    return {
        Platform: os.platform(),
        Arch: os.arch()
    };
}

console.log(getOS());
//18- ---------------------------------------------
const fs = require("node:fs");

function readChunks(filePath) {
    const readStream = fs.createReadStream(filePath);

    readStream.on("data", (chunk) => {
        console.log(chunk);
    });

    readStream.on("end", () => {
        console.log("Finished reading the file");
    });

    readStream.on("error", (err) => {
        console.log("Reading failed:", err);
    });
}

readChunks("./big.txt");
//19- ---------------------------------------------
const fs = require("node:fs");

function copyFile(source, destination) {
    const readStream = fs.createReadStream(source);
    const writeStream = fs.createWriteStream(destination);

    readStream.pipe(writeStream);

    writeStream.on("finish", () => {
        console.log("File copied using streams");
    });
}

copyFile("./source.txt", "./dest.txt");

//20- ---------------------------------------------

const fs = require("node:fs");
const zlib = require("node:zlib");

function compressFile(source, destination) {
    fs.createReadStream(source)
        .pipe(zlib.createGzip())
        .pipe(fs.createWriteStream(destination));
}

compressFile("./data.txt", "./data.txt.gz");