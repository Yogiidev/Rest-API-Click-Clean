require('dotenv').config();
const express = require('express');
const app = express();
const fs = require('fs');
const YAML = require('yaml');
const swaggerUi = require('swagger-ui-express');
const cors = require('cors');
const router = require('./routes');

const file = fs.readFileSync('./doc.yaml', 'utf-8');
const swaggerDocument = YAML.parse(file);

app.use(express.json());
app.use(cors());
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
app.use('/api', router);

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`server running at http://localhost:${port}`));
