const Docker = require('dockerode');
const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

// Initialize Docker
// This will fail if Docker is not running on the machine, which is expected in some environments.
let docker;
try {
    docker = new Docker({ socketPath: '/var/run/docker.sock' });
} catch (e) {
    console.warn("Failed to initialize Docker client. Execution will likely fail or require fallback.");
    docker = null;
}

const LANGUAGES = {
    javascript: {
        image: 'node:14-alpine',
        cmd: ['node', '/code/script.js'],
        filename: 'script.js'
    },
    python: {
        image: 'python:3.9-alpine',
        cmd: ['python', '/code/script.py'],
        filename: 'script.py'
    },
    java: {
        image: 'openjdk:11-jdk-slim',
        cmd: ['sh', '-c', 'javac /code/Main.java && java -cp /code Main'],
        filename: 'Main.java'
    }
};

/**
 * Executes code in a secure Docker container.
 * @param {string} language - The programming language.
 * @param {string} code - The source code.
 * @returns {Promise<string>} - The output of the execution.
 */
exports.executeInDocker = async (language, code) => {
    if (!docker) {
        throw new Error("Docker is not available in this environment.");
    }

    const config = LANGUAGES[language.toLowerCase()];
    if (!config) {
        throw new Error(`Language ${language} not supported for execution.`);
    }

    // Prepare a temporary directory on the host to mount (simulated approach)
    // In a real production env (like AWS ECS/Fargate or a dedicated runner),
    // we might stream the file content into the container or use a volume.
    // For this localized Docker setup, we'll try to use a stream or simple exec.

    // NOTE: Mounting host volumes requires the host path.
    // In a contained environment, creating a container and writing to it is safer/easier.

    const containerName = `execution-${uuidv4()}`;
    let container;

    try {
        // 1. Create the container
        // We limit memory and CPU to prevent abuse
        container = await docker.createContainer({
            Image: config.image,
            Cmd: ['/bin/sh', '-c', 'sleep 10'], // Keep it alive briefly to write file and run
            Tty: false,
            Name: containerName,
            HostConfig: {
                Memory: 128 * 1024 * 1024, // 128MB limit
                NanoCpus: 500000000, // 0.5 CPU
                NetworkMode: 'none' // No internet access for security
            }
        });

        await container.start();

        // 2. Write the code to a file inside the container
        // We can use an exec command to write the file, or use putArchive.
        // Simple hack: echo the content to the file.
        // Be careful with escaping. A better way is passing encoded string or using 'tar'.
        // For simplicity in this demo code, we'll assume we can write simple streams.

        // Let's use a robust Exec to write file:
        // Or construct the command to run the code passed as an argument (if short).
        // Since code can be multi-line, writing to file is best.

        // As 'dockerode' putArchive is complex to setup without a tar stream library,
        // We will try a simpler approach:
        // Run a container that purely takes the code via STDIN?
        // Or we use the 'cmd' to echo.

        // Let's rely on a Exec instance to write the file using 'cat'.
        // Ensure directory exists first
        const execMkdir = await container.exec({
            Cmd: ['mkdir', '-p', '/code'],
            AttachStdout: true,
            AttachStderr: true
        });
        await execMkdir.start();

        const execWrite = await container.exec({
            Cmd: ['sh', '-c', `cat > /code/${config.filename}`],
            AttachStdin: true,
            AttachStdout: true
        });

        const execWriteStream = await execWrite.start({ hijack: true, stdin: true });
        execWriteStream.output.end(code); // Write code to stdin of 'cat'

        // Wait for write to finish? It's a stream.
        await new Promise(r => setTimeout(r, 500)); // Brief wait for IO

        // 3. Execute the code
        const execRun = await container.exec({
            Cmd: config.cmd,
            AttachStdout: true,
            AttachStderr: true
        });

        const stream = await execRun.start({ hijack: true, stdin: false });

        // Capture output
        let output = '';
        stream.on('data', (chunk) => {
            // Docker stream headers (8 bytes) need stripping if using 'dockerode' demux?
            // Actually exec start with hijack returns the raw stream usually.
            // Let's just convert to string.
            output += chunk.toString('utf8');
        });

        await new Promise((resolve, reject) => {
            stream.on('end', resolve);
            stream.on('error', reject);
            // Safety timeout
            setTimeout(() => {
                stream.destroy();
                resolve();
            }, 5000);
        });

        // Cleanup characters (sometimes docker includes headers)
        // Note: Real dockerode demuxing is cleaner, but this serves the "Concept" display.
        return output.replace(/[^\x20-\x7E\n\r\t]/g, '').trim();

    } catch (err) {
        console.error("Docker Execution Error:", err);
        throw err;
    } finally {
        // 4. Cleanup
        if (container) {
            try {
                await container.stop();
                await container.remove();
            } catch (e) { /* ignore cleanup errors */ }
        }
    }
};
