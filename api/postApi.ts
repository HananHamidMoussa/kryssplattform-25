import { PostData } from "@/utils/postData";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  updateDoc,
} from "firebase/firestore";
import { db } from "@/firebaseConfig";
import { uploadImageToFirebase } from "./imageApi";

export const createPost = async (post: PostData) => {
  try {
    const uploadedImageUrls: string[] = [];
    // Upload images sequentially
    if (Array.isArray(post.images) && post.images.length > 0) {
      for (const uri of post.images) {
        if (!uri) continue; // skip empty strings or nulls
        const downloadUrl = await uploadImageToFirebase(uri);
        if (!downloadUrl) {
          console.warn(`Image upload failed for ${uri}`);
          continue; // optionally skip instead of throwing
        }
        uploadedImageUrls.push(downloadUrl);
      }
    } else {
      console.log("No images to upload for this post.");
    }
    // Create Firestore document
    const postWithImages: PostData = {
      ...post,
      images: uploadedImageUrls,
    };
    const docRef = await addDoc(collection(db, "posts"), postWithImages);
    const postWithId = { ...postWithImages, id: docRef.id };

    // Optionally update doc with its ID
    await updateDoc(docRef, postWithId);
    console.log("Document written with ID:", postWithId.id);
    return postWithId;
  } catch (e) {
    console.error("Error adding document", e);
    return null;
  }
};



export const getAllPosts = async () => {
  const queryResult = await getDocs(collection(db, "posts"));
  return queryResult.docs.map((doc) => {
    console.log(doc.data());
    return { ...doc.data(), id: doc.id } as PostData;
  });
};

export const getPostById = async (id: string) => {
  const specificPost = await getDoc(doc(db, "posts", id));
  console.log("post by spesific id", specificPost.data());
  return {
    ...specificPost.data(),
    id: specificPost.id,
  } as PostData;
};

export const deletePost = async (id: string) => {
  try {
    await deleteDoc(doc(db, "posts", id));
    console.log("Document successfully deleted!");
  } catch (e) {
    console.error("Error removing document: ", e);
  }
};

export const updatePosts = async (posts: PostData[]) => {
  const updatedPosts = posts.map(async (post:PostData) => {
    try {
      const postRef = doc(db, "posts", post.id); // Reference each post by ID
      await updateDoc(postRef, post);
      console.log(`Post ${post.id} updated successfully!`);
      }
    catch (error) {
      console.error("error in update process: ", error);
    }
})
}
