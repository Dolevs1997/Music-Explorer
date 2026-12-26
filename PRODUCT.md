# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

People exploring music from around the world. Their job is to pick a place or describe what they feel like hearing, and get playable songs back. They often use the app on a phone.

## Product Purpose

Music Explorer is an AI-assisted music discovery web app. Success means a user gets from an intent (a country, a description, a sound they heard) to music playing.

## Positioning

Discovery by location: the user picks a country on a map and hears music from there. Text, voice, song recognition and genre categories support that journey.

## Operating Context

- Search by typed description or by voice (OpenAI turns it into song suggestions).
- Pick a country on a Google map, then search or browse within it.
- Recognize a song from a recording (ACRCloud).
- Browse genre categories and their playlists (Spotify data).
- Play songs through YouTube video, with a persistent player bar.
- Save songs to personal playlists, revisit recent songs, set a profile country.
- Sign in with email and password or with Google.

## Capabilities and Constraints

- Client: React and Vite. Server: Node, Express and TypeScript. Hosted on Google Cloud at music-explorer.com.
- The country chosen on the map takes priority over the profile country for text and voice song suggestions. Video lookup still uses the profile country.
- External services and their quotas bound what is possible: OpenAI, YouTube Data, Spotify, Google Maps, ACRCloud.
- The interface copy is currently English and the layout is left-to-right.

## Brand Commitments

- Name: Music Explorer.
- Logo: the Lucide `AudioLines` icon in purple (`#A855F7`) with a glow, next to the name.
- Dark purple identity.

## Evidence on Hand

- Intro video: `client/public/app-intro.mp4`.
- Illustration with the app name: `client/public/logo-app.png` (not the in-app logo).
- No testimonials, usage figures or press. Do not invent any.

## Product Principles

1. Place comes first: location should be visible and easy to change.
2. Every search method leads to the same playable result.
3. The music keeps playing while the user moves around.
4. The phone is a first-class screen.

## Accessibility & Inclusion

- Mobile use must work fully.
- Hebrew interface and right-to-left layout are not currently required. Search input may still be in Hebrew.
