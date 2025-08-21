import * as FileSystem from "expo-file-system";
import { StorageAccessFramework } from "expo-file-system";

export const downloadFile = async (pdfUrl: any) => {
  const permissions =
    await StorageAccessFramework.requestDirectoryPermissionsAsync();
  if (!permissions.granted) {
    console.log("Permission not granted");
    return;
  }

  try {
    const fileUri = FileSystem.documentDirectory + "downloaded-file.pdf";

    const { uri } = await FileSystem.downloadAsync(pdfUrl, fileUri);

    console.log("File downloaded to:", uri);
  } catch (error) {
    console.error("Error downloading the file:", error);
  }
};

export const DownloadPdf = async (fileName: any) => {
  const permissions =
    await StorageAccessFramework.requestDirectoryPermissionsAsync();
  if (!permissions.granted) {
    return;
  }

  await StorageAccessFramework.createFileAsync(
    permissions.directoryUri,
    fileName,
    "application/pdf"
  )
    .then((r) => {
      console.log(r);
    })
    .catch((e) => {
      console.log(e);
    });
};

export const DownloadBasePdf = async (fileName: any, base64Data: any) => {
  const permissions =
    await StorageAccessFramework.requestDirectoryPermissionsAsync();
  if (!permissions.granted) {
    return;
  }

  await StorageAccessFramework.createFileAsync(
    permissions.directoryUri,
    fileName,
    "application/pdf"
  )
    .then(async (uri) => {
      await FileSystem.writeAsStringAsync(uri, base64Data, {
        encoding: FileSystem.EncodingType.Base64,
      });
    })
    .catch((e) => {
      console.log(e);
    });
};
