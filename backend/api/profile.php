<?php

require_once __DIR__ . '/../cors.php';

setCorsHeaders();
handleOptionsRequest();

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

require_once __DIR__ . '/../config.php';
require_once __DIR__ . '/../jwt.php';

$token = getBearerToken();

if (!$token) {
    http_response_code(401);
    echo json_encode(['success' => false, 'message' => 'Token required']);
    exit;
}

$payload = validateJWT($token);

if (!$payload) {
    http_response_code(401);
    echo json_encode(['success' => false, 'message' => 'Invalid or expired token']);
    exit;
}

echo json_encode([
    'success' => true,
    'user' => [
        'username' => $payload['username'],
        'email' => $payload['email'],
    ],
]);
