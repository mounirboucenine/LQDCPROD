<?php

declare(strict_types=1);

namespace App\Mail;

use InvalidArgumentException;
use PHPMailer\PHPMailer\Exception as PHPMailerException;
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\SMTP;

final class Mailer
{
    /** @var array<string, mixed> */
    private array $config;

    /**
     * @param array<string, mixed> $config
     */
    public function __construct(array $config)
    {
        $this->config = array_merge([
            'host' => '',
            'port' => 587,
            'encryption' => 'tls',
            'smtp_auth' => true,
            'username' => '',
            'password' => '',
            'from_address' => '',
            'from_name' => '',
            'reply_to_address' => null,
            'reply_to_name' => '',
            'charset' => PHPMailer::CHARSET_UTF8,
            'timeout' => 30,
            'debug' => SMTP::DEBUG_OFF,
            'debug_output' => 'error_log',
        ], $config);
    }

    public static function fromEnv(?string $configPath = null): self
    {
        $path = $configPath ?? dirname(__DIR__, 2) . '/config/mail.php';

        if (!is_file($path)) {
            throw new InvalidArgumentException("Mail configuration file not found: {$path}");
        }

        /** @var array<string, mixed> $config */
        $config = require $path;

        return new self($config);
    }

    /**
     * Create a pre-configured PHPMailer instance using the SMTP configuration.
     *
     * @throws PHPMailerException
     */
    public function createMessage(): PHPMailer
    {
        $this->validateConfig();

        $mail = new PHPMailer(true);
        $mail->isSMTP();
        $mail->Host = (string) $this->config['host'];
        $mail->Port = (int) $this->config['port'];
        $mail->SMTPAuth = (bool) $this->config['smtp_auth'];

        if ($mail->SMTPAuth) {
            $mail->Username = (string) $this->config['username'];
            $mail->Password = (string) $this->config['password'];
        }

        $encryption = strtolower(trim((string) $this->config['encryption']));
        switch ($encryption) {
            case 'tls':
            case 'starttls':
                $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
                break;
            case 'ssl':
            case 'smtps':
                $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
                break;
            case 'none':
            case '':
                $mail->SMTPSecure = '';
                $mail->SMTPAutoTLS = false;
                break;
            default:
                throw new InvalidArgumentException(
                    "Unsupported MAIL_ENCRYPTION value '{$encryption}'. Expected 'tls', 'ssl', or 'none'."
                );
        }

        $mail->CharSet = (string) $this->config['charset'];
        $mail->Timeout = (int) $this->config['timeout'];
        $mail->SMTPDebug = (int) $this->config['debug'];
        $mail->Debugoutput = $this->config['debug_output'];

        $mail->setFrom(
            (string) $this->config['from_address'],
            (string) ($this->config['from_name'] ?? '')
        );

        $replyTo = $this->config['reply_to_address'] ?? null;
        if (is_string($replyTo) && trim($replyTo) !== '') {
            $mail->addReplyTo($replyTo, (string) ($this->config['reply_to_name'] ?? ''));
        }

        return $mail;
    }

    /**
     * Build a complete PHPMailer message without sending it.
     *
     * @param string|array<int|string, string|array{email: string, name?: string}> $to
     * @param array{
     *     cc?: string|array<int|string, string|array{email: string, name?: string}>,
     *     bcc?: string|array<int|string, string|array{email: string, name?: string}>,
     *     reply_to?: string|array{email: string, name?: string},
     *     from?: array{email: string, name?: string},
     *     attachments?: array<int, string|array{path: string, name?: string}>,
     *     headers?: array<string, string>,
     *     is_html?: bool,
     * } $options
     *
     * @throws PHPMailerException
     */
    public function buildMessage(
        string|array $to,
        string $subject,
        string $body,
        ?string $textBody = null,
        array $options = []
    ): PHPMailer {
        $mail = $this->createMessage();

        if (isset($options['from']['email'])) {
            $mail->setFrom($options['from']['email'], $options['from']['name'] ?? '');
        }

        $this->addRecipients($mail, 'addAddress', $to);

        if (isset($options['cc'])) {
            $this->addRecipients($mail, 'addCC', $options['cc']);
        }

        if (isset($options['bcc'])) {
            $this->addRecipients($mail, 'addBCC', $options['bcc']);
        }

        if (isset($options['reply_to'])) {
            $mail->clearReplyTos();
            if (is_string($options['reply_to'])) {
                $mail->addReplyTo($options['reply_to']);
            } else {
                $mail->addReplyTo($options['reply_to']['email'], $options['reply_to']['name'] ?? '');
            }
        }

        if (isset($options['attachments'])) {
            foreach ($options['attachments'] as $attachment) {
                if (is_string($attachment)) {
                    $mail->addAttachment($attachment);
                } else {
                    $mail->addAttachment($attachment['path'], $attachment['name'] ?? '');
                }
            }
        }

        if (isset($options['headers'])) {
            foreach ($options['headers'] as $name => $value) {
                $mail->addCustomHeader($name, $value);
            }
        }

        $isHtml = $options['is_html'] ?? true;
        $mail->isHTML($isHtml);
        $mail->Subject = $subject;
        $mail->Body = $body;

        if ($isHtml) {
            $mail->AltBody = $textBody ?? $this->htmlToPlainText($body);
        }

        return $mail;
    }

    /**
     * Send an email via the configured SMTP server.
     *
     * @param string|array<int|string, string|array{email: string, name?: string}> $to
     * @param array<string, mixed> $options
     *
     * @throws PHPMailerException
     */
    public function send(
        string|array $to,
        string $subject,
        string $body,
        ?string $textBody = null,
        array $options = []
    ): bool {
        $mail = $this->buildMessage($to, $subject, $body, $textBody, $options);

        return $mail->send();
    }

    /**
     * Verify SMTP connectivity and authentication without sending an email.
     *
     * @throws PHPMailerException
     */
    public function testConnection(): bool
    {
        $mail = $this->createMessage();

        if (!$mail->smtpConnect()) {
            return false;
        }

        $mail->smtpClose();

        return true;
    }

    private function validateConfig(): void
    {
        if (trim((string) $this->config['host']) === '') {
            throw new InvalidArgumentException('MAIL_HOST is required in your .env configuration.');
        }

        if (trim((string) $this->config['from_address']) === '') {
            throw new InvalidArgumentException('MAIL_FROM_ADDRESS is required in your .env configuration.');
        }

        if ((bool) $this->config['smtp_auth']) {
            if (trim((string) $this->config['username']) === '') {
                throw new InvalidArgumentException(
                    'MAIL_USERNAME is required when MAIL_SMTP_AUTH is enabled.'
                );
            }

            if ((string) $this->config['password'] === '') {
                throw new InvalidArgumentException(
                    'MAIL_PASSWORD is required when MAIL_SMTP_AUTH is enabled.'
                );
            }
        }
    }

    /**
     * @param 'addAddress'|'addCC'|'addBCC' $method
     * @param string|array<int|string, string|array{email: string, name?: string}> $recipients
     *
     * @throws PHPMailerException
     */
    private function addRecipients(PHPMailer $mail, string $method, string|array $recipients): void
    {
        if (is_string($recipients)) {
            $mail->{$method}($recipients);
            return;
        }

        foreach ($recipients as $key => $value) {
            if (is_array($value)) {
                $mail->{$method}($value['email'], $value['name'] ?? '');
            } elseif (is_string($key) && str_contains($key, '@')) {
                $mail->{$method}($key, $value);
            } else {
                $mail->{$method}($value);
            }
        }
    }

    private function htmlToPlainText(string $html): string
    {
        $withBreaks = preg_replace('/<\s*(br|\/p|\/div|\/li|\/h[1-6])\s*\/?>/i', "\n", $html) ?? $html;
        $decoded = html_entity_decode(strip_tags($withBreaks), ENT_QUOTES | ENT_HTML5, 'UTF-8');

        return trim((string) preg_replace("/\n{3,}/", "\n\n", $decoded));
    }
}
