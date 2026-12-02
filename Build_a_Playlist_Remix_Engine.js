/*
In this lab, you will build a program that creates a single remix playlist from multiple playlists submitted by listeners.

Each listener provides a list of songs they want to hear. Some songs may appear more than once, and some artists may show up too many times.
Your job is to work through these playlists step by step: combine them into one list, score each song, remove duplicate songs, limit how often 
the same artist appears, and then create a final play order.
*/

const playlists = [
  [
    {
      trackId: "trk101",
      artist: "Velvet Comet",
      title: "Crimson Afterglow",
      votes: 5,
      bpm: 122
    },
    {
      trackId: "trk102",
      artist: "Neon Harbor",
      title: "Static Horizon",
      votes: 2,
      bpm: 108
    },
    {
      trackId: "trk103",
      artist: "Lunar Arcade",
      title: "Midnight Frequency",
      votes: 4,
      bpm: 128
    }
  ],
  [
    {
      trackId: "trk201",
      artist: "Solar Echo",
      title: "Glass Skyline",
      votes: 3,
      bpm: 115
    },
    {
      trackId: "trk202",
      artist: "Velvet Comet",
      title: "Satellite Hearts",
      votes: 6,
      bpm: 124
    }
  ]
];


// turns nested playlists into one flat list and records where each track came from
function flattenPlaylists(playlists) {
  if (!Array.isArray(playlists)) {
    return [];
  }
  let flatArray = [];
  for (let playlist of playlists) {
    for (let track of playlist) {
      // save [playlistIndex, trackIndex] so we know its original spot
      track.source = [playlists.indexOf(playlist), playlist.indexOf(track)];
      flatArray.push(track);
    }
  }

  return flatArray;
}

// calculates a score for each track based on votes and how close bpm is to 120
function scoreTracks(flattenPlaylist) {
  let scoredTracks = [];
  for (let track of flattenPlaylist) {
    // higher votes boost score; distance from 120 bpm reduces it
    track.score = track.votes * 10 - Math.abs(track.bpm - 120);
    scoredTracks.push(track);
  }
  return scoredTracks;
}

// removes duplicate tracks by keeping only the first time each trackId appears
function dedupeTracks(scoredTracks) {
  let dedupedPlaylist = [];
  let trackIds = [];

  for (let track of scoredTracks) {
    if (!trackIds.includes(track.trackId)) {
      dedupedPlaylist.push(track);
      trackIds.push(track.trackId);
    }
  }
  return dedupedPlaylist;
}

// limits how many times the same artist can appear in the playlist
function enforceArtistQuota(dedupedTracks, num) {
  let quotatedPlaylist = [];
  let artistOccurrence = {};
  for (let track of dedupedTracks) {
    // start count at 0 the first time we see this artist
    if (!Object.hasOwn(artistOccurrence, track.artist)) {
      artistOccurrence[track.artist] = 0;
    }
    if (artistOccurrence[track.artist] < num) {
      quotatedPlaylist.push(track);
      artistOccurrence[track.artist] += 1;
    }
  }
  return quotatedPlaylist;
}

// turns the final tracks into numbered play slots starting from 1
function buildSchedule(enforcedList) {
  let trackSchedule = [];
  for (let track of enforcedList) {
    trackSchedule.push({ slot: enforcedList.indexOf(track) + 1, trackId: track.trackId });
  }

  return trackSchedule;
}

// runs the full pipeline from raw playlists to the final play schedule
function remixPlaylist(playlists, num) {
  let flattenPlaylist = flattenPlaylists(playlists);
  let scoredTracks = scoreTracks(flattenPlaylist);
  let dedupedTracks = dedupeTracks(scoredTracks);
  let enforcedList = enforceArtistQuota(dedupedTracks, num);
  let scheduledList = buildSchedule(enforcedList);

  return scheduledList;
}



