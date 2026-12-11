<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, max-age=0');
header('X-Content-Type-Options: nosniff');

function reply(int $status, array $payload): never {
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE);
    exit;
}
function clean_value(mixed $value, int $max = 2000): string {
    if (!is_string($value)) return '';
    $value = trim(str_replace("\0", '', $value));
    return function_exists('mb_substr') ? mb_substr($value, 0, $max, 'UTF-8') : substr($value, 0, $max);
}
function escape_html(string $value): string {
    return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    reply(405, ['error' => 'Method not allowed.']);
}
$contentType = strtolower($_SERVER['CONTENT_TYPE'] ?? '');
if (!str_contains($contentType, 'application/json')) reply(415, ['error' => 'Please submit the form using the website form.']);
$length = (int)($_SERVER['CONTENT_LENGTH'] ?? 0);
if ($length > 24000) reply(413, ['error' => 'The submitted form is too large.']);

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$host = strtolower($_SERVER['HTTP_HOST'] ?? '');
if ($origin !== '') {
    $originHost = strtolower((string)parse_url($origin, PHP_URL_HOST));
    if ($originHost === '' || !hash_equals($host, $originHost)) reply(403, ['error' => 'Request origin could not be verified.']);
}

$raw = file_get_contents('php://input');
$input = json_decode($raw ?: '', true);
if (!is_array($input)) reply(400, ['error' => 'The submitted information could not be read.']);
if (clean_value($input['website'] ?? '', 200) !== '') reply(200, ['ok' => true]); // honeypot
$formType = clean_value($input['formType'] ?? '', 20);
if (!in_array($formType, ['contact', 'quote'], true)) reply(400, ['error' => 'The enquiry type is invalid.']);

// Shared-hosting file-based throttle: maximum five submissions per IP in 15 minutes.
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$key = hash('sha256', $ip . '|' . ($_SERVER['HTTP_USER_AGENT'] ?? ''));
$rateDir = sys_get_temp_dir() . '/baduz-enquiry-rate';
if (!is_dir($rateDir) && !@mkdir($rateDir, 0700, true) && !is_dir($rateDir)) reply(503, ['error' => 'The enquiry service is temporarily unavailable.']);
$rateFile = $rateDir . '/' . $key . '.json';
$fp = @fopen($rateFile, 'c+');
if (!$fp) reply(503, ['error' => 'The enquiry service is temporarily unavailable.']);
flock($fp, LOCK_EX);
$history = json_decode(stream_get_contents($fp) ?: '[]', true);
if (!is_array($history)) $history = [];
$now = time();
$history = array_values(array_filter($history, static fn($t) => is_int($t) && ($now - $t) < 900));
if (count($history) >= 5) {
    flock($fp, LOCK_UN); fclose($fp);
    reply(429, ['error' => 'Too many enquiries have been submitted from this connection. Please wait and try again.']);
}
$history[] = $now;
ftruncate($fp, 0); rewind($fp); fwrite($fp, json_encode($history)); fflush($fp);
flock($fp, LOCK_UN); fclose($fp);

$fields = [];
foreach ($input as $keyName => $value) {
    if (in_array((string)$keyName, ['formType', 'website', 'consent'], true)) continue;
    if (count($fields) >= 24) break;
    $label = clean_value((string)$keyName, 80);
    $value = clean_value($value, 2000);
    if ($label !== '' && $value !== '') $fields[] = [$label, $value];
}
$values = [];
foreach ($fields as [$label, $value]) $values[$label] = $value;
$name = clean_value($values['Full name'] ?? '', 120);
$company = clean_value($values['Company'] ?? '', 140);
$email = strtolower(clean_value($values['Email'] ?? '', 160));
$telephone = clean_value($values['Telephone'] ?? '', 24);
$consent = ($input['consent'] ?? null) === 'on' || ($input['consent'] ?? null) === true;
if (!$name || !$company || !$email || !$telephone || !$consent) reply(400, ['error' => 'Please complete all required fields and accept the privacy notice.']);
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) reply(400, ['error' => 'Please enter a valid email address.']);
if (!preg_match('/^[+0-9() .-]{7,24}$/', $telephone) || preg_match_all('/\d/', $telephone) < 7) reply(400, ['error' => 'Please enter a valid telephone number.']);

// Private config is deliberately outside public_html. See BADUZ_ENQUIRY_SETUP.md.
$documentRoot = rtrim($_SERVER['DOCUMENT_ROOT'] ?? dirname(__DIR__, 2), '/');
$configPath = dirname($documentRoot) . '/baduz-private-config.php';
if (!is_file($configPath)) reply(503, ['error' => 'The enquiry service is temporarily unavailable. Please contact Baduz directly.']);
$config = require $configPath;
if (!is_array($config)) reply(503, ['error' => 'The enquiry service is temporarily unavailable.']);
$apiKey = (string)($config['RESEND_API_KEY'] ?? '');
$from = (string)($config['BADUZ_FROM_EMAIL'] ?? '');
$destinations = $config['BADUZ_ENQUIRY_TO'] ?? ['info@baduz.co.ke', 'enquiry@baduz.co.ke'];
if (is_string($destinations)) $destinations = array_filter(array_map('trim', explode(',', $destinations)));
if (!$apiKey || !$from || !is_array($destinations) || !$destinations || !filter_var(preg_replace('/^.*<([^>]+)>.*$/', '$1', $from), FILTER_VALIDATE_EMAIL)) {
    error_log('Baduz enquiry service configuration or PHP cURL extension is missing.');
    reply(503, ['error' => 'The enquiry service is temporarily unavailable. Please contact Baduz directly.']);
}
$subject = $formType === 'contact'
    ? 'Website contact enquiry — ' . (clean_value($values['Enquiry topic'] ?? '', 100) ?: 'General enquiry')
    : 'Website quotation request — ' . (clean_value($values['Division'] ?? '', 100) ?: 'New request');
$rows = '';
$textLines = ['New Baduz ' . ($formType === 'contact' ? 'contact enquiry' : 'quotation request'), ''];
foreach ($fields as [$label, $value]) {
    $rows .= '<tr><th align="left" valign="top" style="padding:9px 12px;border-bottom:1px solid #d5e0ea;color:#123b70;width:190px">' . escape_html($label) . '</th><td style="padding:9px 12px;border-bottom:1px solid #d5e0ea;white-space:pre-wrap">' . nl2br(escape_html($value)) . '</td></tr>';
    $textLines[] = $label . ":\n" . $value;
}
$textLines[] = '';
$textLines[] = 'Submitted through the Baduz website.';
$payload = [
    'from' => $from,
    'to' => array_values($destinations),
    'reply_to' => $email,
    'subject' => $subject,
    'text' => implode("\n", $textLines),
    'html' => '<div style="font-family:Arial,sans-serif;color:#17324f;max-width:760px;margin:auto"><h2 style="color:#123b70">' . escape_html($subject) . '</h2><p>A new enquiry has been submitted through the Baduz website.</p><table style="border-collapse:collapse;width:100%;font-size:14px">' . $rows . '</table><p style="margin-top:20px;color:#60758b;font-size:12px">Reply directly to this email to respond to ' . escape_html($name) . '.</p></div>'
];
$context = stream_context_create(['http' => [
    'method' => 'POST',
    'header' => "Authorization: Bearer " . $apiKey . "\r\nContent-Type: application/json\r\nAccept: application/json\r\n",
    'content' => json_encode($payload, JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE),
    'timeout' => 25,
    'ignore_errors' => true,
]]);
$response = @file_get_contents('https://api.resend.com/emails', false, $context);
$status = 0;
foreach (($http_response_header ?? []) as $headerLine) {
    if (preg_match('/^HTTP\/\S+\s+(\d{3})/', $headerLine, $match)) $status = (int)$match[1];
}
$result = json_decode(is_string($response) ? $response : '', true);
if ($response === false || $status < 200 || $status >= 300 || empty($result['id'])) {
    error_log('Baduz Resend delivery failure: HTTP ' . $status . '; ' . substr((string)$response, 0, 1000));
    reply(502, ['error' => 'We could not deliver your enquiry right now. Please try again shortly or contact Baduz directly.']);
}
reply(200, ['ok' => true, 'message' => 'Your enquiry has been sent.', 'reference' => $result['id']]);
