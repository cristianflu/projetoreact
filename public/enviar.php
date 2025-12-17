<?php
$destino = "contato@phtphoenix.com.br";
$assunto = "Nova Mensagem do Site - PHT Phoenix";

$nome = trim($_POST['nome'] ?? '');
$email = trim($_POST['email'] ?? '');
$empresa = trim($_POST['empresa'] ?? '');
$telefone = trim($_POST['telefone'] ?? '');
$mensagem = trim($_POST['mensagem'] ?? '');

if (empty($nome) || empty($email) || empty($mensagem) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    header("Location: /contato?status=error");
    exit;
}

$corpo = "
<h2>Nova Mensagem do Site</h2>
<p><strong>Data/Hora:</strong> " . date('d/m/Y H:i') . "</p>
<p><strong>Nome:</strong> $nome</p>
<p><strong>E-mail:</strong> $email</p>
<p><strong>Empresa:</strong> " . ($empresa ?: 'Não informado') . "</p>
<p><strong>Telefone:</strong> " . ($telefone ?: 'Não informado') . "</p>
<hr>
<p><strong>Mensagem:</strong><br>" . nl2br(htmlspecialchars($mensagem)) . "</p>
";

$headers = "MIME-Version: 1.0\r\n";
$headers .= "Content-type: text/html; charset=UTF-8\r\n";
$headers .= "From: Site PHT <$email>\r\n";
$headers .= "Reply-To: $email\r\n";

if (mail($destino, $assunto, $corpo, $headers)) {
    header("Location: /contato?status=success");
} else {
    error_log("Falha no envio para $destino");
    header("Location: /contato?status=error");
}
exit;
?>