<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $name = trim($_POST["name"]);
    $email = trim($_POST["email"]);
    $message = trim($_POST["message"]);

    $to = "aiturgankazybekova2004@gmail.com";  
    $subject = "Новое обращение с сайта студентов КР";

    $body = "Поступило новое обращение:\n\n";
    $body .= "ФИО: $name\n";
    $body .= "Email: $email\n\n";
    $body .= "Сообщение:\n$message\n";

    $headers = "From: noreply@student-portal.kg\r\n";
    $headers .= "Reply-To: $email\r\n";

    if (mail($to, $subject, $body, $headers)) {
        // Перенаправление с параметром success=1
        header("Location: index.html?success=1");
    } else {
        echo "Ошибка отправки сообщения";
    }
}
?>
