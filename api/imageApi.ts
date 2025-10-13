import { getStorageRef } from "@/firebaseConfig";
import { uploadBytes, getDownloadURL } from "firebase/storage";

export const uploadImageToFirebase = async (uri: string) => {

  const fetchResponse = await fetch(uri);
  const blob = await fetchResponse.blob();

  const imageName = uri.split("/").pop()?.split(".")[0] ?? "anonymtBilde";
  console.log("imageName", imageName);

  const uploadPath = `images/${imageName}`;

  const imageRef = getStorageRef(uploadPath);

  try {
    await uploadBytes(imageRef, blob);
    const downloadURL = await getDownloadURL(imageRef);
    console.log("Download URL:", downloadURL);
    return downloadURL;
  } catch (e) {
    console.error("error uploading image", e);
    return "ERROR";
  }
};