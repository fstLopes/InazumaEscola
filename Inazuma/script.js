//ENDOU
function mudarEndou() {
    const texto = document.getElementById("textoEndou");
    const imagem = document.getElementById("Endou");
    texto.textContent = "Tecnicas: Mão Fantasma, Elemento: Montanha ⛰️; Punho de Fogo, Elemento: Fogo 🔥; Punho Explosivo, Elemento: Fogo 🔥; Mão Demoniaca, Elemento: Montanha ⛰️; Punho da Justiça, Elemento: Vento 🌫️; Martelo da Ira, Elemento: Montanha ⛰️; Mão Dimensional, Elemento: Floresta 🌳; Captura Divina, Elemento: Montanha ⛰️.";
    imagem.src = "imagens/EndouJapao.png";
    imagem.alt = "Endou Japao";
}
document.getElementById("EDU").addEventListener("click", mudarEndou);

//GOUENJI
function mudarGouenji() {
    const texto = document.getElementById("textoGouenji");
    const imagem = document.getElementById("Gouenji");
    texto.textContent = "Tecnicas: Tornado de Fogo, Elemento: Fogo 🔥\n; Furacão Dragão, Elemento: Fogo 🔥\n; Gol Relâmpago, Elemento: Vento 🌫️\n; Gol Relâmpago 1, Elemento: Vento 🌫️\n; Catavento de Fogo, Elemento: Fogo 🔥\n; Relâmpago Destruidor, Elemento: Vento 🌫️\n; Tempestade Explosiva, Elemento: Fogo 🔥\n; Fogo Cruzado, Elemento: Fogo/Vento 🔥🌫️\n; A Terra, Elemento: Montanha ⛰️\n; Hélice Dinamite, Elemento: Fogo 🔥\n; Tempestade do Tigre, Elemento: Fogo 🔥\n; Grande Incendio, Elemento: Fogo 🔥\n; Corrente de Jato, Elemento: Vento 🌫️";
    imagem.src = "imagens/GouenjiJapao.png";
    imagem.alt = "Gouenji usando suas técnicas";
}
document.getElementById("GOJ").addEventListener("click", mudarGouenji);

//KIDOU
function mudarKidou() {
    const texto = document.getElementById("textoKidou");
    const imagem = document.getElementById("Kidou");
    texto.textContent = "Tecnicas: Pinguins Imperiais n2, Elemento: Floresta 🌳; Duplo Boost, Elemento: Fogo 🔥; Relâmpago Destruidor, Elemento: Vento 🌫️; Bola Ilusoria, Elemento: Floresta 🌳; Zona Mortal 2, Elemento: Floresta 🌳; Campos Assassinos, Elemento: Floresta 🌳; Pinguins Imperiais n3, Elemento: Floresta 🌳; Big Bang, Elemento: Fogo 🔥.";
    imagem.src = "imagens/KidouTecnicas.png";
    imagem.alt = "Kidou usando suas técnicas";
}
document.getElementById("KDU").addEventListener("click", mudarKidou);

//APHRODI
function mudarAphrodi() {
    const texto = document.getElementById("textoAphrodi");
    const imagem = document.getElementById("Aphrodi");
    texto.textContent = "Tecnicas: Tempo Celestial, Elemento: Vento 🌫️; Asas Celestiais, Elemento: Vento 🌫️; Ruptura Divina, Elemento: Vento 🌫️; Ruptura do Cáos, Elemento: Floresta 🌳.";
    imagem.src = "imagens/AphrodiCoreia.png";
    imagem.alt = "Aphrodi usando suas técnicas";
}
document.getElementById("AFD").addEventListener("click", mudarAphrodi);

//FUBUKI
function mudarFubuki() {
    const texto = document.getElementById("textoFubuki");
    const imagem = document.getElementById("Fubuki");
    texto.textContent = "Tecnicas: Vendaval Eterno, Elemento: Vento 🌫️; Chão de Gelo, Elemento: Vento 🌫️; Lobo Lendario, Elemento: Vento 🌫️; Fogo Cruzado, Elemento: Vento/Fogo 🌫️🔥; Anjo de Neve, Elemento: Vento 🌫️; Besta Trovão, Elemento: Vento 🌫️; O Furacão, Elemento: Vento 🌫️; O Nascimento, Elemento: Vento 🌫️; Big Bang, Elemento: Fogo 🔥.";
    imagem.src = "imagens/FubukiTecnicas.png";
    imagem.alt = "Fubuki usando suas técnicas";
}
document.getElementById("FBK").addEventListener("click", mudarFubuki);