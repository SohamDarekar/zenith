import type { SoundOption } from '../types';

export const SOUND_OPTIONS: SoundOption[] = [
  {
    id: 'none',
    name: 'No Sound',
    url: '',
  },
  {
    id: 'rain',
    name: 'Rain',
    url: 'https://cdn.pixabay.com/download/audio/2022/05/13/audio_257112ce5c.mp3?filename=rain-and-thunder-16705.mp3',
  },
  {
    id: 'fireplace',
    name: 'Fireplace',
    url: 'https://cdn.pixabay.com/download/audio/2022/01/18/audio_4f5e8bc8a9.mp3?filename=fireplace-6307.mp3',
  },
  {
    id: 'cafe',
    name: 'Cafe Ambience',
    url: 'https://cdn.pixabay.com/download/audio/2021/08/09/audio_bb630cc098.mp3?filename=coffee-shop-ambience-6889.mp3',
  },
  {
    id: 'ocean',
    name: 'Ocean Waves',
    url: 'https://cdn.pixabay.com/download/audio/2022/02/22/audio_d1718ab41b.mp3?filename=ocean-waves-112906.mp3',
  },
];

export const NOTIFICATION_SOUND_URL = 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmcaOS2J0fPSdCEC';

class AudioManager {
  private ambientAudio: HTMLAudioElement | null = null;
  private notificationAudio: HTMLAudioElement | null = null;

  constructor() {
    this.notificationAudio = new Audio(NOTIFICATION_SOUND_URL);
    this.notificationAudio.preload = 'auto';
  }

  playAmbientSound(soundId: string, volume: number = 50): void {
    this.stopAmbientSound();

    if (soundId === 'none') return;

    const soundOption = SOUND_OPTIONS.find(option => option.id === soundId);
    if (!soundOption || !soundOption.url) return;

    try {
      this.ambientAudio = new Audio(soundOption.url);
      this.ambientAudio.loop = true;
      this.ambientAudio.volume = volume / 100;
      this.ambientAudio.play().catch(error => {
        console.warn('Failed to play ambient sound:', error);
      });
    } catch (error) {
      console.warn('Failed to create ambient audio:', error);
    }
  }

  stopAmbientSound(): void {
    if (this.ambientAudio) {
      this.ambientAudio.pause();
      this.ambientAudio.currentTime = 0;
      this.ambientAudio = null;
    }
  }

  setAmbientVolume(volume: number): void {
    if (this.ambientAudio) {
      this.ambientAudio.volume = Math.max(0, Math.min(1, volume / 100));
    }
  }

  playNotification(): void {
    if (this.notificationAudio) {
      this.notificationAudio.currentTime = 0;
      this.notificationAudio.play().catch(error => {
        console.warn('Failed to play notification sound:', error);
      });
    }
  }

  cleanup(): void {
    this.stopAmbientSound();
    if (this.notificationAudio) {
      this.notificationAudio.pause();
      this.notificationAudio = null;
    }
  }
}

export const audioManager = new AudioManager();
