<?php

define('JWT_SECRET', getenv('JWT_SECRET') ?: 'your_secret_key_change_in_production');
define('JWT_EXPIRY', 3600);

function base64UrlEncode(string $data): string
{
    return rtrim(strtr(base64_encode($data), '+/', '-_'), '=');
}

function base64UrlDecode(string $data): string
{
    $remainder = strlen($data) % 4;
    if ($remainder) {
        $data .= str_repeat('=', 4 - $remainder);
    }

    return base64_decode(strtr($data, '-_', '+/'));
}

function generateJWT(array $payload): string
{
    $header = base64UrlEncode(json_encode(['alg' => 'HS256', 'typ' => 'JWT']));
    $payload['exp'] = time() + JWT_EXPIRY;
    $encodedPayload = base64UrlEncode(json_encode($payload));
    $signature = base64UrlEncode(
        hash_hmac('sha256', $header . '.' . $encodedPayload, JWT_SECRET, true)
    );

    return $header . '.' . $encodedPayload . '.' . $signature;
}

function validateJWT(string $token): array|false
{
    $parts = explode('.', $token);

    if (count($parts) !== 3) {
        return false;
    }

    [$header, $payload, $signature] = $parts;

    $validSignature = base64UrlEncode(
        hash_hmac('sha256', $header . '.' . $payload, JWT_SECRET, true)
    );

    if (!hash_equals($validSignature, $signature)) {
        return false;
    }

    $data = json_decode(base64UrlDecode($payload), true);

    if (!$data || !isset($data['exp']) || $data['exp'] < time()) {
        return false;
    }

    return $data;
}

function getBearerToken(): string|null
{
    $header = $_SERVER['HTTP_AUTHORIZATION'] ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION'] ?? '';

    if (preg_match('/Bearer\s(\S+)/', $header, $matches)) {
        return $matches[1];
    }

    return null;
}
