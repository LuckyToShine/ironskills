---
name: ffprobe-audit
description: "Fast read-only media checks with ffprobe: constant or variable frame rate, codecs, pixel format, color tags, rotation, audio layout and stream durations. Use when the user asks whether a clip is CFR or VFR, what codec or audio a file has, why audio drifts in an editor, or whether files match before a concat or upload. Do not use for converting, trimming, re-encoding or fixing files, measuring loudness or true peak, judging visual quality, or downloading media."
license: MIT
---

# ffprobe audit

Read only. Do not run `ffmpeg` as part of this skill. Quote file names, and prefix a name that starts with a hyphen with `./`.

## 1. Read the headers

```bash
ffprobe -v error -show_entries \
format=format_name,duration,size,bit_rate:stream=index,codec_type,codec_name,profile,width,height,pix_fmt,color_space,color_transfer,color_primaries,r_frame_rate,avg_frame_rate,time_base,start_time,duration,has_b_frames,sample_rate,channels,channel_layout,bit_rate:stream_side_data=rotation \
-of json "$f"
```

This is quick at any file size because it does not scan the whole file. Reading the output:

- A missing field means the container does not store it. MKV and WebM often lack per-stream `duration` and `bit_rate`.
- `rotation` of 90 or -90 means the displayed width and height are swapped.
- `color_transfer` of `smpte2084` (PQ) or `arib-std-b67` (HLG) means HDR.
- `yuv420p10le` is 10-bit. Many browsers and older devices cannot play 10-bit H.264.
- Cover art appears as a video stream (often `mjpeg` or `png`). `-select_streams V:0`, with a capital V, skips it.
- Compare video and audio `start_time` and `duration`. A gap over about 0.1 s is worth reporting.

## 2. Check for constant frame rate

`r_frame_rate` equal to `avg_frame_rate` hints at CFR and does not prove it. A difference suggests VFR, though a long first or last frame can also cause one. Confirm with timestamps from a bounded sample:

```bash
cfr_sample() {  # usage: cfr_sample FILE [START_SECONDS]
  ffprobe -v error -select_streams V:0 -read_intervals "${2:-0}%+20" \
    -show_entries packet=pts -of csv=p=0 "$1" |
  tr -d ',' | awk '/^-?[0-9]+$/' | sort -n |
  awk -v s="${2:-0}" '{t[NR]=$1}
    END {lo=(s>0)?18:2; hi=NR-16
      for(i=lo;i<=hi;i++){c[t[i]-t[i-1]]++; n++}
      if(!n){print "sample too short"; exit}
      for(d in c) print c[d], d}' | sort -rn
}
cfr_sample "$f"
cfr_sample "$f" 60
```

Each output line is a count and a frame gap in `time_base` ticks. Take one sample at the start and one or two further in, inside the known duration.

Packets arrive in decode order. With B-frames their pts values are out of order, so the function sorts them before taking gaps. It drops 16 frames at the cut edges because reordering can leave holes there. Do not add several intervals to one call, since the jump between them looks like a dropped frame.

| Gaps in the sample | Verdict |
| --- | --- |
| One value | CFR in the sample |
| Two values one tick apart, e.g. 33 and 34 at 1/1000 | CFR with timestamp rounding, usual in MKV |
| Mostly one value, plus exact multiples of it | CFR with dropped frames |
| Several values, or a spread of more than one tick | VFR |

Example: a phone clip at 1/90000 gave gaps from 3010 to 3017 and one of 4015, with `r_frame_rate` 179/6 against an average near 29.85. That is VFR.

Say "CFR in the sampled ranges" unless you scanned the whole file. For a full scan, drop `-read_intervals` and warn that it reads every packet, which is slow on large or remote files.

If pts is `N/A` throughout, as in some AVI or raw streams, repeat with `packet=dts` and say so.

## 3. Focused checks

Keyframe times in the first 20 seconds:

```bash
ffprobe -v error -select_streams V:0 -skip_frame nokey -read_intervals '%+20' \
  -show_entries frame=pts_time -of csv=p=0 "$f"
```

Exact frame count, which reads all packets without decoding them:

```bash
ffprobe -v error -select_streams V:0 -count_packets \
  -show_entries stream=nb_read_packets -of csv=p=0 "$f"
```

Audio tracks and languages:

```bash
ffprobe -v error -select_streams a \
  -show_entries stream=index,codec_name,sample_rate,channels,channel_layout:stream_tags=language \
  -of compact=p=0 "$f"
```

Empty output means there is no audio stream. A silent track still shows up as a normal stream.

## Limits

- ffprobe reads metadata and has no loudness measurement. LUFS and true peak need a decoding filter such as `ebur128` in ffmpeg, which is a separate task to offer.
- `bit_rate` is an average and says little about visual quality.
- A clean header does not show that every frame decodes.
- `moov atom not found` means an unfinished or truncated MP4. Report it and do not attempt a repair.

## Report

One line per file: container, video codec and profile, displayed size, frame rate with the CFR or VFR verdict and the ranges sampled, pixel format, audio codec, rate and channels, then any mismatch. For a concat check, list only the fields that differ between files.
