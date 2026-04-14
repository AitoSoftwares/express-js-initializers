const router = require('express').Router();

function loadRoutes() {
    // Dynamically load all route files in the current directory, assuming they end with '.routes.js'
    const fs = require('fs');
    const path = require('path');
    const routesPath = path.join(__dirname);
    fs.readdirSync(routesPath).forEach(file => {
        if (file.endsWith('.routes.js')) {
            const route = require(path.join(routesPath, file));
            router.use('/', route);
        }
    });
}

loadRoutes();

module.exports = router;