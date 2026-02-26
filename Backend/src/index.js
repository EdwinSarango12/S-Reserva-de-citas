import {app, server} from './server.js';
import connection from './database.js';

console.log('Inicializando servidor...');

await connection();

const PORT = app.get('port');
server.listen(PORT, () => {
    console.log(`Server ok on http://localhost:${PORT}`);
});