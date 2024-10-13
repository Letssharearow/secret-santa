import JSZip from "jszip";
import { saveAs } from "file-saver";

// Define the SecretSantaPair interface
export interface SecretSantaPair {
  giver: string;
  receiver: string;
}

// Function to generate the zip file
export const generateSecretSantaZip = async (pairs: SecretSantaPair[]) => {
  const zip = new JSZip();

  // Add a text file for each pair
  pairs.forEach((pair) => {
    const fileName = `${pair.giver}.txt`;
    const fileContent = pair.receiver;

    // Add the file to the zip
    zip.file(fileName, fileContent);
  });

  // Generate the zip file and trigger download
  const zipBlob = await zip.generateAsync({ type: "blob" });

  // Use FileSaver.js to trigger download
  saveAs(zipBlob, "SecretSanta.zip");
};

// Example usage:
const pairs: SecretSantaPair[] = [
  { giver: "Alice", receiver: "Bob" },
  { giver: "Charlie", receiver: "Dana" },
  { giver: "Eve", receiver: "Frank" },
];

generateSecretSantaZip(pairs);
