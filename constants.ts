import { Category, WordItem } from './types';

// =====================================================================
// ASSET CONFIGURATION
// =====================================================================

export const ASSETS = {
  // --- Images ---
  // Ganti file di folder 'assets' sesuai nama ini
  MENU_BACKGROUND: './assets/bg_menu.png', // Gunakan gambar Langit/Pelangi untuk menu
  
  // Menu Category Icons
  ICON_BENDA: 'https://cdn-icons-png.flaticon.com/512/1048/1048950.png', 
  ICON_KERJA: 'https://cdn-icons-png.flaticon.com/512/3774/3774341.png', 
  ICON_SIFAT: 'https://cdn-icons-png.flaticon.com/512/210/210545.png', 
  ICON_ACAK: 'https://cdn-icons-png.flaticon.com/512/4225/4225700.png', 

  // Player & Environment
  PLAYER_RUN_1: 'https://cdn-icons-png.flaticon.com/512/5556/5556516.png', 
  PLAYER_RUN_2: 'https://cdn-icons-png.flaticon.com/512/5556/5556528.png', 
  PLAYER_JUMP: 'https://cdn-icons-png.flaticon.com/512/5556/5556468.png', 
  OBSTACLE: 'https://cdn-icons-png.flaticon.com/512/2909/2909337.png', 
  
  // Game Background
  BACKGROUND: './assets/bg_game.png', // Gunakan gambar Hutan/Jalan untuk game

  // --- UI Icons ---
  UI_STAR: 'https://cdn-icons-png.flaticon.com/512/1828/1828884.png',
  UI_PAUSE: 'https://cdn-icons-png.flaticon.com/512/2920/2920686.png', 
  UI_ARROW_LEFT: 'https://cdn-icons-png.flaticon.com/512/271/271220.png',
  UI_ARROW_RIGHT: 'https://cdn-icons-png.flaticon.com/512/271/271228.png',

  // --- Audio ---
  // Siapkan file audio di folder assets/audio/
  BGM: './assets/audio/bgm.mp3', 
  JUMP_SFX: './assets/audio/jump.mp3',       
  GAME_OVER_SFX: './assets/audio/gameover.mp3',  
};

// =====================================================================
// WORD DICTIONARY
// =====================================================================

export const WORD_DATABASE: WordItem[] = [
  // --- KATA BENDA (Objects) ---
  { id: 'b1', category: Category.BENDA, indonesian: 'Motor', malay: 'Kerete', audioFile: 'assets/audio/kerete.mp3', image: 'https://cdn-icons-png.flaticon.com/512/3097/3097144.png' },
  { id: 'b2', category: Category.BENDA, indonesian: 'Sepatu', malay: 'Kasut', audioFile: 'assets/audio/kasut.mp3', image: 'https://cdn-icons-png.flaticon.com/512/2742/2742674.png' },
  { id: 'b3', category: Category.BENDA, indonesian: 'Sepeda', malay: 'Sepede', audioFile: 'assets/audio/sepede.mp3', image: 'https://cdn-icons-png.flaticon.com/512/2972/2972185.png' },
  { id: 'b4', category: Category.BENDA, indonesian: 'Mobil', malay: 'Oto', audioFile: 'assets/audio/oto.mp3', image: 'https://cdn-icons-png.flaticon.com/512/2554/2554936.png' },
  { id: 'b5', category: Category.BENDA, indonesian: 'Rumah', malay: 'Rumah', audioFile: 'assets/audio/rumah.mp3', image: 'https://cdn-icons-png.flaticon.com/512/609/609803.png' },
  { id: 'b6', category: Category.BENDA, indonesian: 'Ikan', malay: 'Ikan', audioFile: 'assets/audio/ikan.mp3', image: 'https://cdn-icons-png.flaticon.com/512/3065/3065759.png' },
  { id: 'b7', category: Category.BENDA, indonesian: 'Burung', malay: 'Buwung', audioFile: 'assets/audio/buwung.mp3', image: 'https://cdn-icons-png.flaticon.com/512/3065/3065735.png' },
  { id: 'b8', category: Category.BENDA, indonesian: 'Jaring', malay: 'Belat', audioFile: 'assets/audio/belat.mp3', image: 'https://cdn-icons-png.flaticon.com/512/1614/1614949.png' },
  { id: 'b9', category: Category.BENDA, indonesian: 'Kamar', malay: 'Bilik', audioFile: 'assets/audio/bilik.mp3', image: 'https://cdn-icons-png.flaticon.com/512/3002/3002241.png' },
  { id: 'b10', category: Category.BENDA, indonesian: 'Tirai', malay: 'Tabir', audioFile: 'assets/audio/tabir.mp3', image: 'https://cdn-icons-png.flaticon.com/512/3233/3233268.png' },

  // --- KATA KERJA (Verbs) ---
  { id: 'k1', category: Category.KERJA, indonesian: 'Makan', malay: 'Makan', audioFile: 'assets/audio/makan.mp3', image: 'https://cdn-icons-png.flaticon.com/512/706/706164.png' },
  { id: 'k2', category: Category.KERJA, indonesian: 'Pulang', malay: 'Balek', audioFile: 'assets/audio/balek.mp3', image: 'https://cdn-icons-png.flaticon.com/512/2069/2069509.png' },
  { id: 'k3', category: Category.KERJA, indonesian: 'Tidur', malay: 'Tido', audioFile: 'assets/audio/tido.mp3', image: 'https://cdn-icons-png.flaticon.com/512/3094/3094837.png' },
  { id: 'k4', category: Category.KERJA, indonesian: 'Mandi', malay: 'Mandi', audioFile: 'assets/audio/mandi.mp3', image: 'https://cdn-icons-png.flaticon.com/512/2644/2644923.png' },
  { id: 'k5', category: Category.KERJA, indonesian: 'Pergi', malay: 'Pegi', audioFile: 'assets/audio/pegi.mp3', image: 'https://cdn-icons-png.flaticon.com/512/2942/2942353.png' },
  { id: 'k6', category: Category.KERJA, indonesian: 'Bicara', malay: 'Cakap', audioFile: 'assets/audio/cakap.mp3', image: 'https://cdn-icons-png.flaticon.com/512/3050/3050525.png' },
  { id: 'k7', category: Category.KERJA, indonesian: 'Diam', malay: 'Diam', audioFile: 'assets/audio/diam.mp3', image: 'https://cdn-icons-png.flaticon.com/512/4359/4359737.png' },
  { id: 'k8', category: Category.KERJA, indonesian: 'Lari', malay: 'Lari', audioFile: 'assets/audio/lari.mp3', image: 'https://cdn-icons-png.flaticon.com/512/2544/2544078.png' },
  { id: 'k9', category: Category.KERJA, indonesian: 'Bangun', malay: 'Bangkit', audioFile: 'assets/audio/bangkit.mp3', image: 'https://cdn-icons-png.flaticon.com/512/1256/1256671.png' },
  { id: 'k10', category: Category.KERJA, indonesian: 'Berakhir', malay: 'Tamat', audioFile: 'assets/audio/tamat.mp3', image: 'https://cdn-icons-png.flaticon.com/512/3588/3588265.png' },

  // --- KATA SIFAT (Adjectives & Misc) ---
  { id: 's1', category: Category.SIFAT, indonesian: 'Cantik', malay: 'Lawo', audioFile: 'assets/audio/lawo.mp3', image: 'https://cdn-icons-png.flaticon.com/512/3050/3050226.png' },
  { id: 's2', category: Category.SIFAT, indonesian: 'Baru', malay: 'Baharu', audioFile: 'assets/audio/baharu.mp3', image: 'https://cdn-icons-png.flaticon.com/512/4206/4206037.png' },
  { id: 's3', category: Category.SIFAT, indonesian: 'Tidak', malay: 'Tak', audioFile: 'assets/audio/tak.mp3', image: 'https://cdn-icons-png.flaticon.com/512/1828/1828843.png' },
  { id: 's4', category: Category.SIFAT, indonesian: 'Pandai', malay: 'Bijak', audioFile: 'assets/audio/bijak.mp3', image: 'https://cdn-icons-png.flaticon.com/512/2232/2232688.png' },
  { id: 's5', category: Category.SIFAT, indonesian: 'Kapan', malay: 'Bile', audioFile: 'assets/audio/bile.mp3', image: 'https://cdn-icons-png.flaticon.com/512/3176/3176378.png' },
  { id: 's6', category: Category.SIFAT, indonesian: 'Benar', malay: 'Nian', audioFile: 'assets/audio/nian.mp3', image: 'https://cdn-icons-png.flaticon.com/512/148/148767.png' },
  { id: 's7', category: Category.SIFAT, indonesian: 'Lebar', malay: 'Lebo', audioFile: 'assets/audio/lebo.mp3', image: 'https://cdn-icons-png.flaticon.com/512/3358/3358866.png' },
  { id: 's8', category: Category.SIFAT, indonesian: 'Pesan', malay: 'Amanat', audioFile: 'assets/audio/amanat.mp3', image: 'https://cdn-icons-png.flaticon.com/512/3062/3062634.png' },
  { id: 's9', category: Category.SIFAT, indonesian: 'Cepat', malay: 'Pesat', audioFile: 'assets/audio/pesat.mp3', image: 'https://cdn-icons-png.flaticon.com/512/2164/2164599.png' },
  { id: 's10', category: Category.SIFAT, indonesian: 'Ribut', malay: 'Bising', audioFile: 'assets/audio/bising.mp3', image: 'https://cdn-icons-png.flaticon.com/512/2853/2853386.png' },
];

// ADJUSTED FOR KINDERGARTEN DIFFICULTY
export const GAME_SPEED_START = 3; 
export const JUMP_FORCE = 14;      
export const GRAVITY = 0.5;        
export const MAX_WORDS_PER_GAME = 10; 
