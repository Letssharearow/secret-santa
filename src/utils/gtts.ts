import JSZip from "jszip";
import { ImportData, SecretSantaPair } from "./common/model";
import { saveAs } from "file-saver";
import { audioText, exportFileName, circleFileName } from "./common/constants";
import { generateChristmasGiftTag } from "./generateChristmasGiftTag";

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

  // Convert base64 string to Blob
  const binaryString = window.atob(audioContent);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return new Blob([bytes], { type: "audio/mp3" });
}

// Function to generate the zip file with text and audio
export const generateSecretSantaZip = async (
  pairs: SecretSantaPair[],
  importData: ImportData,
  isAudioChecked: boolean = false
) => {
  const zip = new JSZip();

  let secretCircle =
    "Below is the full circle for the secret santa. View only if you know what you are doing\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n";
  // Add a text file and its corresponding audio file for each pair
  for (const pair of pairs) {
    const textFileName = `${pair.giver}.txt`;
    const audioFileName = `${pair.giver}.mp3`;
    const fileContent = generateChristmasGiftTag(pair.receiver);

    // Add the text file to the zip
    zip.file(textFileName, fileContent);

    // Generate and add the audio file to the zip
    if (isAudioChecked) {
      const audioBlob = await generateAudio(audioText + pair.receiver);
      zip.file(audioFileName, audioBlob);
    }

    secretCircle = secretCircle + pair.giver + " -> " + pair.receiver + "\n";
  }

  // Add importData as JSON in the zip
  zip.file(exportFileName, JSON.stringify(importData));
  zip.file(circleFileName, secretCircle);

  // Generate the zip file and trigger download
  const zipBlob = await zip.generateAsync({ type: "blob" });

  // Use FileSaver.js to trigger download
  saveAs(zipBlob, "SecretSanta.zip");
};
