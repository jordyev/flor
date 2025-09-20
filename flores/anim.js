// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "Aunque este lejitos. ", time: 0 },
  { text: "De alguna u otra forma tienen que llegarte las flores amarillas :D", time: 5 },
  { text: "Tengo ganas de tenerte siempre", time: 13 },
  { text: "De conocerte una y mil veces", time: 18 },
  { text: "Tengo ganas que todos se enteren", time: 26 },
  { text: "Si existe suerte, la mía es quererte", time: 31 },
  { text: "Si te falta vida, yo te la daría", time: 37 },
  { text: "Si un día tú me faltas, yo no sé qué haría", time: 40 },
  { text: "Porque eres el principio y el final", time: 45 },
  { text: "Eres tú", time: 51 },
  { text: "sólo tú", time: 57 },
  { text: "¿Qué importa el mundo entero?", time: 64 },
  { text: "Si lo único que quiero", time: 66 },
  { text: "Eres tú", time: 70 },
  { text: "Tengo ganas de que no me sueltes", time: 79 },
  { text: "Que lentamente el tiempo vuele", time: 84 },
  { text: "Yo me muero por amanecerte", time: 92 },
  { text: "Que un beso llegue como el Sol y te despierte", time:97 },
  { text: "Si te falta vida, yo te la daría", time: 103 },
  { text: "Si un día tú me faltas, yo no sé qué haría", time: 105 },
  { text: "Porque eres el principio y el final", time: 110 },
  { text: "Eres tú", time: 117 },
  { text: "sólo tú", time: 123 },
  { text: "¿Qué importa el mundo entero?", time: 130 },
  { text: "Si lo único que quiero", time: 132 },
  { text: "Eres tú", time: 136 },
  { text: "No, no", time: 141 },
  { text: "Sólo tú", time: 148 },
  { text: "Eres tú, sólo tú", time: 153 },
  { text: "Lo que quiero eres sólo tú", time: 156 },
  { text: "No me importa nada, el mundo entero", time: 160 },
  { text: "Eres tú", time: 163 },
  { text: "Eres tú", time: 166 },
  { text: "Eres tú", time: 168 },
  { text: "Eres tú", time: 169 },
  { text: "Eres tú", time: 170 },
  { text: "sólo tú", time: 175 },
  { text: "¿Qué importa el mundo entero?", time: 183 },
  { text: "Si lo único que quiero", time: 184 },
  { text: "Eres tú", time: 185 },
  { text: "Siempre seras tu mi amor", time: 196 },
  { text: "Mi niña amada, mi liz", time: 200 },
];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";3
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);