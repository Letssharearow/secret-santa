import JSZip from "jszip";
import { saveAs } from "file-saver";
import { ImportData, Restriction } from "./model";
import { exportFileName } from "./constants";

// Define the SecretSantaPair interface
export interface SecretSantaPair {
  giver: string;
  receiver: string;
}

// Function to generate the zip file
export const generateSecretSantaZip = async (
  pairs: SecretSantaPair[],
  importData: ImportData
) => {
  const zip = new JSZip();

  // Add a text file for each pair
  pairs.forEach((pair) => {
    const fileName = `${pair.giver}.txt`;
    const fileContent = pair.receiver;

    // Add the file to the zip
    zip.file(fileName, fileContent);
  });

  zip.file(exportFileName, JSON.stringify(importData));

  // Generate the zip file and trigger download
  const zipBlob = await zip.generateAsync({ type: "blob" });

  // Use FileSaver.js to trigger download
  saveAs(zipBlob, "SecretSanta.zip");
};
