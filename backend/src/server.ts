import { createServer, type ServerResponse } from 'node:http';
import { getHealth } from './controllers/health.ts';
import { getUsers } from './controllers/users.ts';

const port = process.env.PORT;
if (!port) {
  throw new Error('PORT is required.');
}

const routes = new Map<string, () => unknown>([
  ['/', getHealth],
  ['/health', getHealth],
  ['/users', getUsers],
]);

function sendJson(response: ServerResponse, statusCode: number, body: unknown) {
  response.writeHead(statusCode, { 'Content-Type': 'application/json' });
  response.end(JSON.stringify(body));
}

const server = createServer((request, response) => {
  const path = URL.parse(request.url ?? '', 'http://localhost')?.pathname;
  const controller = path === undefined ? undefined : routes.get(path);

  if (controller === undefined) {
    sendJson(response, 404, { error: 'Not found' });
    return;
  }

  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.setHeader('Allow', 'GET, HEAD');
    sendJson(response, 405, { error: 'Method not allowed' });
    return;
  }

  sendJson(response, 200, controller());
});

server.listen(Number(port), 'localhost', () => {
  const address = server.address();
  if (address && typeof address !== 'string') {
    console.log(`Backend listening at http://localhost:${address.port}`);
  }
});