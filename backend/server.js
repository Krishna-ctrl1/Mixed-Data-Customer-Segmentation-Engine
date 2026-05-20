const express = require('express');
const cors = require('cors');
const { spawn } = require('child_process');

const app = express();

app.use(cors());
app.use(express.json());

app.post('/api/segment', (req, res) => {
    let payload = req.body;
    
    // Backward compatibility if client sends raw array
    if (Array.isArray(payload)) {
        payload = {
            data: payload,
            config: {
                n_clusters: 2,
                numerical_cols: ['Age', 'Income'],
                categorical_cols: ['Subscription', 'Region']
            }
        };
    }
    
    const pythonProcess = spawn('python', ['engine.py']);
    
    let resultData = '';
    let errorData = '';

    pythonProcess.stdout.on('data', (data) => {
        resultData += data.toString();
    });

    pythonProcess.stderr.on('data', (data) => {
        errorData += data.toString();
    });

    pythonProcess.on('close', (code) => {
        if (code !== 0) {
            console.error("ML Engine exit code:", code, errorData);
            return res.status(500).json({ error: "ML Engine failed to process data.", details: errorData });
        }

        try {
            const parsedResult = JSON.parse(resultData);
            if (parsedResult.error) {
                return res.status(400).json({ error: parsedResult.error });
            }
            res.json(parsedResult);
        } catch (error) {
            console.error("Parse Error. Raw Output:", resultData);
            console.error("Error details:", error);
            res.status(500).json({ error: "Invalid response format from ML Engine." });
        }
    });

    // Write input data to stdin and end the input stream
    try {
        pythonProcess.stdin.write(JSON.stringify(payload));
        pythonProcess.stdin.end();
    } catch (writeError) {
        console.error("Failed to write to python stdin:", writeError);
        res.status(500).json({ error: "Failed to communicate with ML Engine." });
    }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`ML Engine API is running on http://localhost:${PORT}`);
});