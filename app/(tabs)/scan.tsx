import { Button, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useState } from 'react';

export default function ScanScreen() {
  const [barcodeData, setBarcodeData] = useState<string | undefined>()
  const [permission, requestPermission] = useCameraPermissions();

  if (!permission) {
    // Camera permissions are still loading.
    return <View />;
  }

  if (!permission.granted) {
    // Camera permissions are not granted yet.
    return (
      <View style={styles.container}>
        <Text style={styles.message}>We need your permission to show the camera</Text>
        <Button onPress={requestPermission} title="grant permission" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <CameraView
        barcodeScannerSettings={{
          barcodeTypes: ["ean13"],
        }}
        onBarcodeScanned={(result) => setBarcodeData(result.data)}
        style={styles.camera}
      />
      {barcodeData && <ThemedText>{barcodeData}</ThemedText>}
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  message: {
    // textAlign: 'center',
    // paddingBottom: 10,
  },
  camera: {
    flex: 1,
    maxHeight: 120
  },
  buttonContainer: {
    // position: 'absolute',
    // bottom: 64,
    // flexDirection: 'row',
    // backgroundColor: 'transparent',
    // width: '100%',
    // paddingHorizontal: 64,
  },
  button: {
    // flex: 1,
    // alignItems: 'center',
  },
  text: {
    // fontSize: 24,
    // fontWeight: 'bold',
    // color: 'white',
  },
});