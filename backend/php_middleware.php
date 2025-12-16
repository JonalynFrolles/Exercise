<?php
use Firebase\JWT\JWT;
use Firebase\JWT\JWK;

function require_firebase_auth(array $headers, string $projectId): array {
    if (!isset($headers['Authorization'])) {
        http_response_code(401);
        return ['error' => 'Missing Authorization header'];
    }

    [$bearer, $token] = explode(' ', $headers['Authorization']);
    if (strtolower($bearer) !== 'bearer' || empty($token)) {
        http_response_code(401);
        return ['error' => 'Invalid Authorization header'];
    }

    try {
        $keys = JWK::parseKeySet(json_decode(file_get_contents("https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com"), true));
        $decoded = JWT::decode($token, $keys, ['RS256']);
        if ($decoded->aud !== $projectId || $decoded->iss !== "https://securetoken.google.com/{$projectId}") {
            throw new Exception('Invalid token issuer');
        }
        return ['uid' => $decoded->user_id, 'claims' => (array)$decoded];
    } catch (Exception $e) {
        http_response_code(401);
        return ['error' => $e->getMessage()];
    }
}
