const http = require('http');
const fs = require('fs');
const querystring = require('querystring');

const server = http.createServer((req, res) => {

    if (req.method === 'GET') {

        if (req.url === '/styles.css') {
            fs.readFile('./public/styles.css', (err, data) => {
                res.writeHead(200, { 'Content-Type': 'text/css' });
                res.end(data);
            });
        }

        if (req.url === '/' || req.url === '/index.html') {
            fs.readFile('./public/index.html', (err, data) => {
                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.end(data);
            });
        }

        if (req.url === '/promedio.html') {
            fs.readFile('./public/promedio.html', (err, data) => {
                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.end(data);
            });
        }

        if (req.url === '/conversion.html') {
            fs.readFile('./public/conversion.html', (err, data) => {
                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.end(data);
            });
        }
    }

    if (req.method === 'POST') {

        let body = '';

        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', () => {

            const datos = querystring.parse(body);

            if (req.url === '/promedio') {

                const nombre = datos.nombre;
                const u1 = parseFloat(datos.u1);
                const u2 = parseFloat(datos.u2);
                const u3 = parseFloat(datos.u3);

                const promedio = (u1 + u2 + u3) / 3;

                let estado;
                if (promedio >= 7) {
                    estado = "Aprobado";
                } else {
                    estado = "Reprobado";
                }

                res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
                res.end(`
                    <link rel="stylesheet" href="/styles.css">
                    <h2>Resultado Promedio</h2>
                    Nombre: ${nombre}<br>
                    Promedio: ${promedio.toFixed(2)}<br>
                    Estado: ${estado}<br><br>
                    <a href="/promedio.html"><button>Calcular otro promedio</button></a><br><br>
                    <a href="/">Volver al menu</a>
                `);
            }

            if (req.url === '/conversion') {

                const pesos = parseFloat(datos.pesos);
                const dolares = pesos / 17;

                res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
                res.end(`
                    <link rel="stylesheet" href="/styles.css">
                    <h2>Resultado Conversion</h2>
                    Dolares: ${dolares.toFixed(2)}<br><br>
                    <a href="/conversion.html"><button>Volver a convertir</button></a><br><br>
                    <a href="/">Volver al menu</a>
                `);
            }
        });
    }

});

server.listen(3000, () => {
    console.log("Servidor funcionando en http://localhost:3000");
});