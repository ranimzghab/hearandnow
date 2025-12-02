import React, { useRef, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator, Image } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import * as ImageManipulator from "expo-image-manipulator";
import { useRouter } from "expo-router";
import TextRecognition from "@react-native-ml-kit/text-recognition";

export default function CameraScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef(null);
  const router = useRouter();
  const [photoPreview, setPhotoPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  if (!permission?.granted) {
    return (
      <View style={styles.center}>
        <Text style={{ color: "white", marginBottom: 20 }}>Camera permission is required.</Text>
        <TouchableOpacity style={styles.btn} onPress={requestPermission}>
          <Text style={styles.btnText}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const handleCapture = async () => {
    try {
      setLoading(true);
      const photo = await cameraRef.current.takePictureAsync({ quality: 0.7 });

      // Make the image smaller (ML Kit likes smaller images)
      const resized = await ImageManipulator.manipulateAsync(
        photo.uri,
        [{ resize: { width: 1080 } }],
        { compress: 0.7, format: ImageManipulator.SaveFormat.JPEG }
      );

      setPhotoPreview(resized.uri);

      // Run text recognition
      const result = await TextRecognition.recognize(resized.uri);

      router.push({
        pathname: "/result",
        params: { text: result?.text || "No text detected." },
      });
    } catch (e) {
      console.log("ERROR:", e);
      router.push({
        pathname: "/result",
        params: { text: "Error reading text." },
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ flex: 1 }}>
      {!photoPreview ? (
        <CameraView
          ref={cameraRef}
          style={{ flex: 1 }}
          facing="back"
        />
      ) : (
        <Image source={{ uri: photoPreview }} style={{ flex: 1 }} />
      )}

      <TouchableOpacity style={styles.scanBtn} onPress={handleCapture} disabled={loading}>
        {loading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text style={styles.scanText}>Scan Text</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#111",
  },
  btn: {
    backgroundColor: "#3A86FF",
    padding: 15,
    borderRadius: 8,
  },
  btnText: {
    color: "white",
    fontSize: 18,
  },
  scanBtn: {
    backgroundColor: "#3A86FF",
    padding: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  scanText: {
    color: "white",
    fontSize: 20,
  },
});