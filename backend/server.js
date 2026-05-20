const express = require('express');
const cors = require('cors');
const { spawn } = require('child_process');

const app = express();

app.use(cors());
app.use(express.json());

app.post('/api/segment', (req, res) => {
    const customerData = req.body; 
    
    const pythonProcess = spawn('python', ['engine.py', JSON.stringify(customerData)]);
    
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
            console.error(errorData);
            return res.status(500).json({ error: "ML Engine failed to process data." });
        }

        try {
            const parsedResult = JSON.parse(resultData);
            res.json(parsedResult);
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: "Invalid response format from ML Engine." });
        }
    });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`ML Engine API is running on http://localhost:${PORT}`);
});