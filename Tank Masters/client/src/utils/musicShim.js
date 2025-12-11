// ubica en src/utils/musicShim.js
const MUSIC_PATH = '/assets/music/';
const music = {
  login: new Audio(MUSIC_PATH+'login.mp3'),
  lobby: new Audio(MUSIC_PATH+'lobby.mp3'),
  menu: new Audio(MUSIC_PATH+'menu.mp3'),
  battle: new Audio(MUSIC_PATH+'battle.mp3')
};
Object.values(music).forEach(m=>{ m.loop = true; m.volume = 0.5; });

export function stopAllMusic(){ Object.values(music).forEach(m=>m.pause()); }
export function playSceneMusic(scene){ stopAllMusic(); if(music[scene]) music[scene].play(); }
export function setVolume(v){ Object.values(music).forEach(m=>m.volume = v); }
export { music as MUSIC };
