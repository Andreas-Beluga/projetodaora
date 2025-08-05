<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

$data = json_decode(file_get_contents("php://input"), true);

$nome = $data["nome"] ?? '';
$preco = $data["preco"] ?? '';
$foto = $data["foto"] ?? '';

$host = "localhost";
$db = "bancoloja";
$user = "root";
$pass = "";

$conn = new mysqli($host, $user, $pass, $db);

if ($conn->connect_error) {
    die("Erro de conexão: " . $conn->connect_error);
}

$stmt = $conn->prepare("INSERT INTO produtos (nome, preco, foto) VALUES (?, ?, ?)");
$stmt->bind_param("sds", $nome, $preco, $foto);

if ($stmt->execute()) {
    echo json_encode(["mensagem" => "Produto adicionado com sucesso"]);
} else {
    echo json_encode(["erro" => "Erro ao adicionar produto"]);
}

$stmt->close();
$conn->close();
?>
