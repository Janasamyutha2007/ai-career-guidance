const express = require("express");
const cors = require("cors");
const fetch = require("node-fetch");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/analyze", async (req, res) => {

    console.log("REQUEST RECEIVED");

    const { resume, github, linkedin, role, time } = req.body;

    const prompt = `
You are an AI Career Coach.

Create STRICT 30 day roadmap.

Resume:
${resume}

GitHub:
${github}

LinkedIn:
${linkedin}

Target Role:
${role}

Daily Time:
${time} hours

FORMAT:

DAY_1:
TECHNICAL:
- task
CAREER:
- task
PERSONAL:
- task

Continue EXACTLY until DAY_30.

Rules:
- 30 days
- Each day has technical, career, personal
- Short tasks
- No repetition
`;

    try {

        const response = await fetch("http://127.0.0.1:11434/api/generate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                model: "llama3",
                prompt: prompt,
                stream: false
            })
        });

        const data = await response.json();

        res.json({ result: data.response });

    } catch (err) {
        console.error(err);
        res.status(500).json({ result: "Ollama error" });
    }
});

app.listen(3000, () => console.log("Backend running on port 3000"));
