import { useIsFocused } from 'expo-router';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useEffect } from 'react';
import { AppState, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const source = require('../../app/ui_assets/wayglim.mp4');

/** Full-bleed looping background. Playback runs only while this screen is focused and the app is active. */
export default function Video() {
  const isFocused = useIsFocused();

  const player = useVideoPlayer(source, (videoPlayer) => {
    videoPlayer.loop = true;
    videoPlayer.muted = true;
    videoPlayer.volume = 0;
    videoPlayer.audioMixingMode = 'mixWithOthers';
    videoPlayer.staysActiveInBackground = false;
    videoPlayer.showNowPlayingNotification = false;
    videoPlayer.allowsExternalPlayback = false;
    videoPlayer.keepScreenOnWhilePlaying = false;
    videoPlayer.bufferOptions = {
      preferredForwardBufferDuration: 2,
      minBufferForPlayback: 1,
    };
  });

  useEffect(() => {
    const sync = (appState = AppState.currentState) => {
      if (isFocused && appState === 'active') {
        player.play();
      } else {
        player.pause();
      }
    };

    sync();
    const subscription = AppState.addEventListener('change', sync);
    return () => {
      subscription.remove();
      player.pause();
    };
  }, [isFocused, player]);

  return (
    <>
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <VideoView
        player={player}
              style={[StyleSheet.absoluteFill, styles.video]}
        contentFit="cover"
        nativeControls={false}
        allowsPictureInPicture={false}
        startsPictureInPictureAutomatically={false}
        allowsVideoFrameAnalysis={false}
        surfaceType="textureView"
        fullscreenOptions={{ enable: false }}
      />
    </View>


      </>
  );
}

const styles = StyleSheet.create({
    video: {
        opacity: .8,
}

})
