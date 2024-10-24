export async function generateAudio(text: string) {
  const response = await fetch(
    "https://texttospeech.googleapis.com/v1/text:synthesize?key=AIzaSyBspjXojc2q6f2gBmz_h6-Xpo5eKfCjvtM",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        input: { text },
        voice: { languageCode: "de-DE", name: "de-DE-Journey-F" },
        audioConfig: { audioEncoding: "MP3" },
      }),
    }
  );

  const data = await response.json();
  const audioContent = data.audioContent;

  // Create and download the MP3 file
  const link = document.createElement("a");
  link.href = "data:audio/mp3;base64," + audioContent;
  link.download = "speech.mp3";
  link.click();
}
