#!/bin/sh
case "${1##*.}" in
  jpg|jpeg|png|gif|webp|bmp|svg|f4v)
    brave-origin --incognito "$1" &
    ;;
  oga|ogg|opus|mp3|wav|flac|m4a|aac)
    pw-play "$1" &
    ;;
  mp4|mkv|webm|avi|mov|m4v)
    mpv "$1" &
    ;;
  *)
    xdg-open "$1" &
    ;;
esac
