// Mock execution engine for now, with fallback to real Docker if available.

const { executeInDocker } = require('../services/dockerService');

exports.executeCode = async (req, res) => {
  const { language, code } = req.body;

  // 1. Try Real Docker Execution
  try {
      // We check if we are in an environment that supports it (mock check)
      // For this specific sandbox, we know Docker isn't running, so we might skip to catch
      // to avoid long timeouts, OR we just let it try and fail.

      // Uncomment the line below to force-skip in dev environments without Docker
      // if (process.env.NO_DOCKER) throw new Error("Docker disabled");

      const output = await executeInDocker(language, code);
      return res.json({ output });

  } catch (err) {
      // 2. Fallback to Simulation/Mock
      // Log the real error for debugging (or for the user to see "Docker not found")
      console.log("Docker execution failed/unavailable, falling back to mock. Reason:", err.message);

      let mockOutput = '';
      if (language === 'javascript') {
          // Basic safe-ish simulation for demo purposes
          // Security Note: This is NOT secure for production.
          try {
             // We can't use eval() safely. We'll just mimic some output or
             // run a very restricted VM if we had 'vm2' installed.
             // For now, return a friendly message + echo.

             // If the code is simple console.log
             const match = code.match(/console\.log\(['"`](.*)['"`]\)/);
             if (match) {
                 mockOutput = match[1];
             } else {
                 mockOutput = `[Simulated Execution]\nSuccessfully analyzed ${language} code.\n(Real execution requires Docker daemon - see server logs)\n\n> Code run complete.`;
             }
          } catch (e) {
              mockOutput = `Error: ${e.message}`;
          }
      } else {
          mockOutput = `[Simulated Execution]\nRunning ${language}...\n\n(Docker daemon not detected)\n\n> Hello from ${language}!`;
      }

      return res.json({
          output: mockOutput,
          isMock: true,
          note: "Executed in Simulation Mode (Docker unavailable)"
      });
  }
};
