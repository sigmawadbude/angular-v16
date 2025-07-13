import http from 'node:http';

const PORT = 3000;

http.createServer(handleRequest)
    .listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });

function handleRequest(req, res) {
    res.on("error", console.error);
    if (req.url === "/api/sse") {
        sseSetup(res);
        sseProgress(res);
    } else {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("Not Found");
    }
}

function sseSetup(res) {
    console.log("sse request received");
    // res.writeHead(200, {
    //     "Content-Type": "text/event-stream",
    //     "Connection": "keep-alive",
    //     "Cache-Control": "no-cache",
    //     "Access-Control-Allow-Origin": "*"
    // });
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Connection", "keep-alive");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

function sseProgress(res, progress = 0) {
    const newProgress = Math.min(progress + Math.random() * 10, 100);
    res.write("event: progress\n");
    res.write(`id: id_${newProgress}\n`);
    res.write(`data: ${Math.floor(newProgress)}\n\n`);
    if (newProgress >= 100) {
        res.write("event: done\n");
        res.write("data: 100% complete\n\n");
    } else {
        setTimeout(() => sseProgress(res, newProgress), Math.random() * 500);
    }
}