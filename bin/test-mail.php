#!/usr/bin/env php
<?php

declare(strict_types=1);

require dirname(__DIR__) . '/vendor/autoload.php';

use App\Mail\Mailer;

$args = array_slice($argv, 1);

if ($args === [] || in_array('--help', $args, true) || in_array('-h', $args, true)) {
    echo "Usage:\n";
    echo "  php bin/test-mail.php --check                 Test SMTP connection and authentication\n";
    echo "  php bin/test-mail.php <recipient@example.com> Send a test email\n";
    exit(0);
}

try {
    $mailer = Mailer::fromEnv();

    if ($args[0] === '--check') {
        $mailer->testConnection();
        echo "SMTP connection and authentication succeeded.\n";
        exit(0);
    }

    $recipient = $args[0];
    if (!filter_var($recipient, FILTER_VALIDATE_EMAIL)) {
        fwrite(STDERR, "Invalid recipient email address: {$recipient}\n");
        exit(1);
    }

    $mailer->send(
        $recipient,
        'PHPMailer Test Email',
        '<h1>PHPMailer is configured</h1><p>This test message was sent via your custom SMTP server.</p>'
    );

    echo "Test email sent to {$recipient}.\n";
    exit(0);
} catch (Throwable $e) {
    fwrite(STDERR, 'Error: ' . $e->getMessage() . "\n");
    exit(1);
}
