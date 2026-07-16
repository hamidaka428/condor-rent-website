<?php
ini_set('display_errors', 0); // за продакшън
error_reporting(E_ALL);

// СМЕНИ ИМЕЙЛА:
$to = "your-email@example.com"; // Смени с реалния имейл при деплой
$subject = "Запитване от condor-bg.net";

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  http_response_code(405);
  echo "Method Not Allowed";
  exit;
}

$name    = isset($_POST['name']) ? trim($_POST['name']) : '';
$phone   = isset($_POST['phone']) ? trim($_POST['phone']) : '';
$email   = isset($_POST['email']) ? trim($_POST['email']) : '';
$message = isset($_POST['message']) ? trim($_POST['message']) : '';

if ($name === '' || $phone === '' || $message === '') {
  http_response_code(400);
  echo "Моля, попълнете задължителните полета.";
  exit;
}

// Sanitization: newlines out (header injection), email validated for Reply-To
$name = str_replace(array("\r","\n"), ' ', $name);
$phone = str_replace(array("\r","\n"), ' ', $phone);
$email = filter_var($email, FILTER_SANITIZE_EMAIL);
$message = str_replace(array("\r","\n"), ' ', $message);

$body =
"Име: ".$name."\n".
"Телефон: ".$phone."\n".
"Имейл: ".$email."\n\n".
"Съобщение:\n".$message."\n";

$headers = "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
if ($email !== '') {
  $headers .= "Reply-To: ".$email."\r\n";
}

$ok = @mail($to, $subject, $body, $headers);

if ($ok) {
  header("Location: thank-you.html");
  exit;
}

// Ако mail() е забранен или не е настроен:
http_response_code(200);
echo "Запитването е получено, но сървърът не успя да изпрати имейл автоматично. Моля, обадете се по телефона.";