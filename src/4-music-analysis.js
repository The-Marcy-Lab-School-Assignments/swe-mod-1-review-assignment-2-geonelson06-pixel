const songs = [
  { title: "Essence", artist: "Wizkid", streams: 2500000, duration: 226, releaseYear: 2020 },
  { title: "Peru", artist: "Fireboy DML", streams: 1800000, duration: 195, releaseYear: 2021 },
  { title: "Last Last", artist: "Burna Boy", streams: 3200000, duration: 275, releaseYear: 2022 },
  { title: "Calm Down", artist: "Rema", streams: 4100000, duration: 239, releaseYear: 2022 },
  { title: "Love Nwantiti", artist: "CKay", streams: 3800000, duration: 134, releaseYear: 2019 },
  { title: "Buga", artist: "Kizz Daniel", streams: 2100000, duration: 242, releaseYear: 2022 }
];

const hitSongs = songs.filter(song => song.streams > 3000000);

const songTitles = songs.map(song => song.title);

const calmDown = songs.find(song => song.title === "Calm Down");

songs.forEach(song => {
  console.log(`${song.title} by ${song.artist} - ${song.streams} streams`);
});
