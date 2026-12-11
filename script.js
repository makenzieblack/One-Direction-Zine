function selectSong(number) {const songs = 
      [ "https://embed.music.apple.com/us/album/what-makes-you-beautiful/482734112?i=482734113",
        "https://embed.music.apple.com/us/album/live-while-were-young-single/563475530?i=563475531",
        "https://embed.music.apple.com/us/album/best-song-ever-from-this-is-us-single/671067308?i=671067497",
        "https://embed.music.apple.com/us/album/four/914559415?i=914559423"];
document.getElementById("music-player").src = songs[number - 1];}
