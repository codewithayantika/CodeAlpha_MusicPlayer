# PLAYORA — Music Beyond Boundaries

A responsive, student-built music discovery website with a deep ocean-blue and dark-green theme.

## Features
- Artist directory including Indian, Bengali, Assamese, Punjabi, Odia and international artists.
- Artist portrait thumbnails are requested from Wikipedia's public summary API when available; initials remain as a fallback.
- Artist profiles include Spotify artist embeds where an artist ID is configured, plus direct Spotify, YouTube Music and lyrics-provider links. Artist profile photos reuse the directory portrait when available and show a generated initials portrait if no reliable photo is available.
- A recent Bollywood playlist is embedded from Spotify and can be refreshed by changing its playlist URL in `index.html`.
- Search, language browsing, likes, playlists, queue, lyrics panel and responsive layout.

## Important playback note
PLAYORA does not host or copy commercial recordings. The custom bottom player contains short demo/sample audio only. Commercial tracks play through Spotify's official embed or external Spotify/YouTube Music pages. Song lyrics open through Musixmatch search; complete copyrighted lyrics are not copied into this student project. Playback, track availability, advertisements and sign-in requirements are controlled by those services and may vary by account, device and region. No website can guarantee uninterrupted playback of every copyrighted song without the appropriate music licences and provider access.

## Run locally
Open `index.html` in a browser, or use VS Code Live Server. An internet connection is needed for fonts, artist portraits, Spotify embeds and external music services.

## Deployment
Upload the contents of this folder to a GitHub repository and enable GitHub Pages from the repository's Pages settings.
