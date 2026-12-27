export type Track = { title: string; artists: string[]; year?: number; spotify: string; youtube?: string; verified: boolean; art: string; artwork?: { src: string; alt: string } };
const spotifyArtist = 'https://open.spotify.com/artist/5pqZ05b1zkz3er6iz4d4qr';
export const tracks: Track[] = [
  { title: 'Nateejay', artists: ['Muhfaad', 'Kartavya'], spotify: spotifyArtist, verified: true, art: 'art-cobalt', artwork: { src: '/assets/videos/nateejay.jpg', alt: 'Nateejay official video thumbnail from Be a Muhfaad!' } },
  { title: 'Humble Gz', artists: ['Muhfaad', 'Roop Bhullar', 'Desi Trap Music'], spotify: spotifyArtist, verified: true, art: 'art-red' },
  { title: 'Pablo', artists: ['Muhfaad'], spotify: spotifyArtist, verified: true, art: 'art-ochre' },
  { title: 'Bitch I Am a God', artists: ['Muhfaad'], spotify: spotifyArtist, verified: true, art: 'art-silver' },
  { title: 'Bhoot Banega', artists: ['Muhfaad', 'Kartavya'], spotify: spotifyArtist, verified: true, art: 'art-purple' },
  { title: 'Maa Kasam', artists: ['Muhfaad'], spotify: spotifyArtist, verified: true, art: 'art-green' },
  { title: 'Moksh', artists: ['Muhfaad', 'Kartavya'], spotify: spotifyArtist, verified: true, art: 'art-ink' },
  { title: 'Aelaan', artists: ['Muhfaad'], spotify: spotifyArtist, verified: true, art: 'art-orange' },
  { title: 'Bulbul', artists: ['Muhfaad', 'Kartavya'], spotify: spotifyArtist, verified: true, art: 'art-pink', artwork: { src: '/assets/videos/bulbul.jpg', alt: 'Bulbul official video thumbnail from Be a Muhfaad!' } },
  { title: 'Tapak Tapak', artists: ['Muhfaad'], spotify: spotifyArtist, verified: true, art: 'art-blue' },
];
export const featuredVideo = { title: 'MAHARAJ', youtube: 'https://www.youtube.com/watch?v=si5qfyeO1pY', credit: 'Official music video · Innovura Entertainment' };
