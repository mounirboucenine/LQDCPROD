<?php

declare(strict_types=1);

use Dotenv\Dotenv;

$projectRoot = dirname(__DIR__);

if (is_file($projectRoot . '/.env')) {
    Dotenv::createImmutable($projectRoot)->safeLoad();
}

$env = static function (string $key, ?string $default = null): ?string {
    $value = $_ENV[$key] ?? $_SERVER[$key] ?? getenv($key);

    if ($value === false || $value === null) {
        return $default;
    }

    $trimmed = trim((string) $value);

    return $trimmed === '' ? $default : $trimmed;
};

$envBool = static function (string $key, bool $default) use ($env): bool {
    $value = $env($key);
    if ($value === null) {
        return $default;
    }

    $parsed = filter_var($value, FILTER_VALIDATE_BOOLEAN, FILTER_NULL_ON_FAILURE);

    return $parsed ?? $default;
};

$envInt = static function (string $key, int $default) use ($env): int {
    $value = $env($key);
    if ($value === null || !is_numeric($value)) {
        return $default;
    }

    return (int) $value;
};

return [
    'host' => $env('MAIL_HOST', ''),
    'port' => $envInt('MAIL_PORT', 587),
    'encryption' => strtolower($env('MAIL_ENCRYPTION', 'tls') ?? 'tls'),
    'smtp_auth' => $envBool('MAIL_SMTP_AUTH', true),
    'username' => $env('MAIL_USERNAME', ''),
    'password' => $env('MAIL_PASSWORD', ''),
    'from_address' => $env('MAIL_FROM_ADDRESS', ''),
    'from_name' => $env('MAIL_FROM_NAME', ''),
    'reply_to_address' => $env('MAIL_REPLY_TO_ADDRESS'),
    'reply_to_name' => $env('MAIL_REPLY_TO_NAME', ''),
    'charset' => $env('MAIL_CHARSET', 'UTF-8'),
    'timeout' => $envInt('MAIL_TIMEOUT', 30),
    'debug' => $envInt('MAIL_DEBUG', 0),
];
