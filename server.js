
const express = require("express");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("JARVIS está funcionando.");
});

app.post("/alexa", async (req, res) => {
  const texto =
    req.body?.request?.intent?.slots?.query?.value ||
    "Hola, soy JARVIS.";

  res.json({
    version: "1.0",
    response: {
      outputSpeech: {
        type: "PlainText",
        text: `Hola, soy JARVIS. He recibido tu consulta: ${texto}`
      },
      shouldEndSession: false
    }
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`JARVIS activo en puerto ${PORT}`);
});
