from pathlib import Path
import math
import shutil
import subprocess
import sys
import tempfile
import wave

import numpy as np

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / 'docs' / 'audio' / 'samples'
SR = 44100
RNG = np.random.default_rng(20261231)
NOTE_OFFSETS = {'C': 0, 'C#': 1, 'D': 2, 'D#': 3, 'E': 4, 'F': 5, 'F#': 6, 'G': 7, 'G#': 8, 'A': 9, 'A#': 10, 'B': 11}


def note_number(name):
    octave = int(name[-1])
    return NOTE_OFFSETS[name[:-1]] + (octave + 1) * 12


def frequency(note):
    return 440 * 2 ** ((note - 69) / 12)


def envelope(t, duration, attack, release):
    return np.minimum(t / attack, 1) * np.minimum(np.maximum(duration - t, 0) / release, 1)


def instrument(name, note, duration):
    release_times = {'piano': 1.5, 'guitar': 1.1, 'nylon': 1.4, 'flute': .18, 'woodwind': .3, 'pad': .45, 'strings': .7, 'marimba': .8, 'pizz': .55, 'bass': .4, 'bell': 1.8, 'brush': .05, 'shaker': .04, 'wood': .12}
    length = duration + release_times[name]
    t = np.arange(math.ceil(length * SR)) / SR
    f = frequency(note)

    if name == 'piano':
        sound = sum(amp * np.sin(2 * np.pi * f * (h + .00012 * h) * t) * np.exp(-t * decay)
                    for h, amp, decay in [(1, 1, 1.35), (2, .32, 2.1), (3, .13, 3.2), (4, .055, 4.6)])
        sound *= envelope(t, length, .008, .09)
    elif name == 'guitar':
        sound = sum((1 / h ** 1.15) * np.sin(2 * np.pi * f * h * t) * np.exp(-t * (1.5 + h * .58))
                    for h in range(1, 8))
        sound *= envelope(t, length, .004, .07)
    elif name == 'nylon':
        sound = sum((1 / h ** 1.75) * np.sin(2 * np.pi * f * h * t) * np.exp(-t * (1.2 + h * .82))
                    for h in range(1, 6))
        sound *= envelope(t, length, .014, .13)
    elif name == 'flute':
        vibrato = .011 * np.sin(2 * np.pi * 5.1 * t) * np.minimum(t / .35, 1)
        sound = np.sin(2 * np.pi * f * t + vibrato) + .17 * np.sin(2 * np.pi * f * 2 * t + vibrato)
        sound += .025 * RNG.standard_normal(len(t))
        sound *= envelope(t, length, .065, .16)
    elif name == 'woodwind':
        vibrato = .006 * np.sin(2 * np.pi * 4.6 * t) * np.minimum(t / .5, 1)
        sound = np.sin(2 * np.pi * f * t + vibrato)
        sound += .065 * np.sin(2 * np.pi * f * 2 * t + vibrato)
        sound += .018 * np.sin(2 * np.pi * f * 3 * t + vibrato)
        breath = RNG.standard_normal(len(t))
        sound += .012 * np.convolve(breath, np.ones(31) / 31, mode='same')
        sound *= envelope(t, length, .11, .26)
    elif name == 'pad':
        sound = np.sin(2 * np.pi * f * t) + .22 * np.sin(2 * np.pi * f * 2 * t)
        sound *= envelope(t, length, .28, .42)
    elif name == 'strings':
        sound = sum(np.sin(2 * np.pi * f * (1 + detune) * t) for detune in [-.0025, 0, .0025]) / 3
        sound += .11 * np.sin(2 * np.pi * f * 2 * t)
        sound *= envelope(t, length, .38, .62)
    elif name == 'marimba':
        sound = np.sin(2 * np.pi * f * t) * np.exp(-t * 5.2)
        sound += .28 * np.sin(2 * np.pi * f * 4 * t) * np.exp(-t * 13)
        sound += .07 * np.sin(2 * np.pi * f * 9.2 * t) * np.exp(-t * 24)
        sound *= envelope(t, length, .003, .05)
    elif name == 'pizz':
        sound = sum((1 / h ** 1.4) * np.sin(2 * np.pi * f * h * t) * np.exp(-t * (5 + h))
                    for h in range(1, 6))
        sound *= envelope(t, length, .003, .05)
    elif name == 'bass':
        sound = (np.sin(2 * np.pi * f * t) + .2 * np.sin(2 * np.pi * f * 2 * t)) * np.exp(-t * 1.4)
        sound *= envelope(t, length, .012, .08)
    elif name == 'bell':
        sound = np.sin(2 * np.pi * f * t) * np.exp(-t * 2.1)
        sound += .25 * np.sin(2 * np.pi * f * 2.01 * t) * np.exp(-t * 3.8)
        sound += .08 * np.sin(2 * np.pi * f * 3.97 * t) * np.exp(-t * 5.4)
        sound *= envelope(t, length, .003, .08)
    elif name == 'brush':
        noise = RNG.standard_normal(len(t))
        soft = np.convolve(noise, np.ones(9) / 9, mode='same')
        sound = (noise - soft) * np.exp(-t * 32) * envelope(t, length, .003, .04)
    elif name == 'shaker':
        noise = RNG.standard_normal(len(t))
        soft = np.convolve(noise, np.ones(17) / 17, mode='same')
        sound = (noise - soft) * np.exp(-t * 48) * envelope(t, length, .002, .025)
    elif name == 'wood':
        sound = np.sin(2 * np.pi * 840 * t) * np.exp(-t * 42)
        sound += .35 * np.sin(2 * np.pi * 1320 * t) * np.exp(-t * 55)
        sound *= envelope(t, length, .002, .04)
    else:
        raise ValueError(name)
    return sound.astype(np.float64)


def render(song):
    seconds_per_beat = 60 / song['bpm']
    total_beats = song['bars'] * song['beats']
    total_seconds = total_beats * seconds_per_beat
    size = round(total_seconds * SR)
    mix = np.zeros((size, 2), dtype=np.float64)

    for start, duration, note, instrument_name, gain, pan in song['events']:
        sound = instrument(instrument_name, note, duration * seconds_per_beat) * gain
        offset = round(start * seconds_per_beat * SR)
        indices = (offset + np.arange(len(sound))) % size
        angle = (pan + 1) * math.pi / 4
        mix[indices, 0] += sound * math.cos(angle)
        mix[indices, 1] += sound * math.sin(angle)

    dry = mix.copy()
    for delay, gain in [(.071, .12), (.113, .09), (.173, .065), (.257, .045)]:
        shift = round(delay * SR)
        mix[:, 0] += np.roll(dry[:, 1], shift) * gain
        mix[:, 1] += np.roll(dry[:, 0], shift) * gain

    mix -= np.mean(mix, axis=0)
    cutoff = song.get('lowpass')
    if cutoff:
        bins = np.fft.rfftfreq(size, 1 / SR)
        response = 1 / (1 + (bins / cutoff) ** 4)
        for channel in range(2):
            mix[:, channel] = np.fft.irfft(np.fft.rfft(mix[:, channel]) * response, n=size)
    mix = np.tanh(mix * 1.15)
    rms = math.sqrt(float(np.mean(mix ** 2)))
    peak = float(np.max(np.abs(mix)))
    mix *= min(.105 / max(rms, 1e-9), .82 / max(peak, 1e-9))
    return mix, total_seconds


def event(events, start, duration, note, instrument_name='piano', gain=.1, pan=0):
    events.append((start, duration, note_number(note) if isinstance(note, str) else note, instrument_name, gain, pan))


def chord(events, start, duration, notes, instrument_name, gain, spread=.5):
    for index, note in enumerate(notes):
        pan = 0 if len(notes) == 1 else -spread + index * (2 * spread / (len(notes) - 1))
        event(events, start, duration, note, instrument_name, gain, pan)


def song_a():
    events = []
    chords = [
        [50, 57, 62, 66], [47, 54, 59, 62], [43, 55, 59, 62], [45, 57, 61, 64],
        [50, 57, 62, 66], [47, 54, 59, 62], [43, 55, 59, 62], [45, 57, 61, 64],
        [43, 55, 59, 62], [42, 50, 57, 62], [40, 52, 55, 59], [45, 57, 61, 64],
        [43, 55, 59, 62], [42, 50, 57, 62], [45, 57, 61, 64], [45, 57, 61, 64],
    ]
    melody = [
        [(0, 1.5, 'F#5'), (1.5, 1.5, 'A5'), (3, 2.5, 'F#5')],
        [(0, 1.5, 'F#5'), (1.5, 1.5, 'D5'), (3, 2.5, 'B4')],
        [(0, 1.5, 'B4'), (1.5, 1.5, 'D5'), (3, 2.5, 'G5')],
        [(0, 1.5, 'E5'), (1.5, 1.5, 'C#5'), (3, 2.5, 'A4')],
        [(0, 1.5, 'D5'), (1.5, 1.5, 'F#5'), (3, 2.5, 'A5')],
        [(0, 1.5, 'B5'), (1.5, 1.5, 'A5'), (3, 2.5, 'F#5')],
        [(0, 1.5, 'G5'), (1.5, 1.5, 'D5'), (3, 2.5, 'B4')],
        [(0, 2.5, 'C#5'), (3, 2.5, 'E5')],
        [(0, 1.5, 'D5'), (1.5, 1.5, 'G5'), (3, 2.5, 'B5')],
        [(0, 1.5, 'A5'), (1.5, 1.5, 'F#5'), (3, 2.5, 'D5')],
        [(0, 1.5, 'B4'), (1.5, 1.5, 'G4'), (3, 2.5, 'E5')],
        [(0, 2.5, 'C#5'), (3, 2.5, 'A4')],
        [(0, 1.5, 'B4'), (1.5, 1.5, 'D5'), (3, 2.5, 'G5')],
        [(0, 1.5, 'F#5'), (1.5, 1.5, 'A5'), (3, 2.5, 'D5')],
        [(0, 1.5, 'E5'), (1.5, 1.5, 'C#5'), (3, 2.5, 'A4')],
        [(0, 2.5, 'E5'), (3, 2.5, 'C#5')],
    ]
    for bar, notes in enumerate(chords):
        start = bar * 6
        chord(events, start, 6, notes[1:], 'strings', .009, .6)
        event(events, start, 3, notes[0], 'piano', .085, -.15)
        for step, chord_index in enumerate([1, 2, 3, 2, 1, 2]):
            event(events, start + step, 1.7, notes[chord_index], 'piano', .04, -.25 + step * .09)
        for beat, duration, note in melody[bar]:
            event(events, start + beat, duration, note_number(note) - 12, 'woodwind', .12, .14)
        event(events, start + 3, .12, 60, 'brush', .006, -.35)
    return {'id': 'a-wutong-home', 'title': 'A · 梧桐小窝', 'bpm': 168, 'beats': 6, 'bars': 16, 'lowpass': 3600, 'events': events}


def song_a_options():
    base = song_a()
    options = []
    for variant in ['a1', 'a2']:
        events = []
        for start, duration, note, instrument_name, gain, pan in base['events']:
            if instrument_name == 'woodwind':
                if variant == 'a1':
                    event(events, start, duration, note + 12, 'piano', .105, pan)
                else:
                    event(events, start, duration, note + 12, 'piano', .065, pan)
                    event(events, start, duration, note, 'woodwind', .072, pan)
                continue
            if instrument_name == 'piano':
                gain = (.105 if duration == 3 else .066) if variant == 'a1' else (.09 if duration == 3 else .048)
            if instrument_name == 'brush':
                gain = .008
            events.append((start, duration, note, instrument_name, gain, pan))
        song_id = 'a1-wutong-piano' if variant == 'a1' else 'a2-wutong-duet'
        title = 'A1 · 梧桐小窝（原钢琴）' if variant == 'a1' else 'A2 · 梧桐小窝（钢琴与木笛）'
        options.append({'id': song_id, 'title': title, 'bpm': 168, 'beats': 6, 'bars': 16, 'events': events})
    return options


def song_b():
    events = []
    chords = [
        [43, 55, 59, 62], [40, 52, 55, 59], [36, 48, 52, 55], [38, 50, 54, 57],
        [43, 55, 59, 62], [40, 52, 55, 59], [36, 48, 52, 55], [38, 50, 54, 57],
        [36, 48, 52, 55], [43, 55, 59, 62], [45, 57, 60, 64], [38, 50, 54, 57],
        [36, 48, 52, 55], [43, 55, 59, 62], [38, 50, 54, 57], [38, 50, 54, 57],
    ]
    melody = [
        [(0, 1.5, 'B4'), (1.5, .5, 'D5'), (2, 2, 'G5')],
        [(0, 1.5, 'G5'), (1.5, .5, 'E5'), (2, 2, 'B4')],
        [(0, 1, 'C5'), (1, 1, 'E5'), (2, 2, 'G5')],
        [(0, 1.5, 'F#5'), (1.5, .5, 'E5'), (2, 2, 'D5')],
        [(0, 1, 'D5'), (1, 1, 'B4'), (2, 2, 'G4')],
        [(0, 1.5, 'B4'), (1.5, .5, 'E5'), (2, 2, 'G5')],
        [(0, 1, 'E5'), (1, 1, 'G5'), (2, 1, 'C6'), (3, 1, 'B5')],
        [(0, 1.5, 'A5'), (1.5, .5, 'F#5'), (2, 2, 'D5')],
        [(0, 1, 'E5'), (1, 1, 'G5'), (2, 2, 'C6')],
        [(0, 1.5, 'B5'), (1.5, .5, 'G5'), (2, 2, 'D5')],
        [(0, 1, 'A4'), (1, 1, 'C5'), (2, 2, 'E5')],
        [(0, 1.5, 'F#5'), (1.5, .5, 'A5'), (2, 2, 'D5')],
        [(0, 1, 'G5'), (1, 1, 'E5'), (2, 2, 'C5')],
        [(0, 1.5, 'D5'), (1.5, .5, 'B4'), (2, 2, 'G4')],
        [(0, 1, 'A4'), (1, 1, 'D5'), (2, 2, 'F#5')],
        [(0, 2, 'A5'), (2, 2, 'F#5')],
    ]
    for bar, notes in enumerate(chords):
        start = bar * 4
        chord(events, start, 4, notes[1:], 'pad', .011, .7)
        event(events, start, 1.8, notes[0], 'bass', .09, -.1)
        event(events, start + 2, 1.5, notes[0], 'bass', .055, -.1)
        for step, chord_index in enumerate([1, 2, 3, 2, 1, 2, 3, 2]):
            event(events, start + step * .5, .85, notes[chord_index], 'guitar', .052, -.4 + step * .1)
        for beat, duration, note in melody[bar]:
            event(events, start + beat, duration, note, 'flute', .073, .22)
        event(events, start + 1, .1, 60, 'brush', .009, -.4)
        event(events, start + 3, .1, 60, 'brush', .009, .35)
    return {'id': 'b-countryside-wind', 'title': 'B · 稻田边的风', 'bpm': 86, 'beats': 4, 'bars': 16, 'events': events}


def song_c():
    events = []
    chords = [
        [48, 60, 64, 67], [45, 57, 60, 64], [41, 57, 60, 65], [43, 59, 62, 67],
        [48, 60, 64, 67], [45, 57, 60, 64], [41, 57, 60, 65], [43, 59, 62, 67],
        [41, 57, 60, 65], [48, 60, 64, 67], [50, 62, 65, 69], [43, 59, 62, 67],
        [41, 57, 60, 65], [48, 60, 64, 67], [43, 59, 62, 67], [48, 60, 64, 67],
    ]
    melody = [
        [(0, .5, 'E5'), (.5, .5, 'G5'), (1.5, .5, 'C6'), (2.5, .5, 'G5'), (3, .5, 'E5')],
        [(0, .5, 'C5'), (1, .5, 'E5'), (1.5, .5, 'A5'), (2.5, .5, 'E5')],
        [(0, .5, 'F5'), (.5, .5, 'A5'), (1.5, .5, 'C6'), (2.5, .5, 'A5'), (3, .5, 'F5')],
        [(0, .5, 'D5'), (1, .5, 'G5'), (1.5, .5, 'B5'), (3, .5, 'D5')],
        [(0, .5, 'G5'), (.5, .5, 'E5'), (1.5, .5, 'C5'), (2, .5, 'D5'), (2.5, .5, 'E5')],
        [(0, .5, 'A5'), (1, .5, 'E5'), (1.5, .5, 'C5'), (3, .5, 'A4')],
        [(0, .5, 'C5'), (.5, .5, 'F5'), (1.5, .5, 'A5'), (2, .5, 'C6'), (3, .5, 'A5')],
        [(0, .5, 'B5'), (1, .5, 'G5'), (1.5, .5, 'D5'), (2.5, .5, 'F5')],
        [(0, .5, 'A5'), (.5, .5, 'C6'), (1.5, .5, 'F5'), (2.5, .5, 'A5')],
        [(0, .5, 'G5'), (1, .5, 'E5'), (1.5, .5, 'C5'), (2.5, .5, 'D5')],
        [(0, .5, 'F5'), (.5, .5, 'A5'), (1.5, .5, 'D6'), (2.5, .5, 'A5'), (3, .5, 'F5')],
        [(0, .5, 'G5'), (1, .5, 'B5'), (1.5, .5, 'D5'), (3, .5, 'B4')],
        [(0, .5, 'C6'), (.5, .5, 'A5'), (1.5, .5, 'F5'), (2.5, .5, 'A5')],
        [(0, .5, 'G5'), (1, .5, 'E5'), (1.5, .5, 'C5'), (2.5, .5, 'D5')],
        [(0, .5, 'D5'), (.5, .5, 'F5'), (1.5, .5, 'B5'), (2.5, .5, 'G5')],
        [(0, .5, 'E5'), (1, .5, 'G5'), (2, .5, 'C6'), (3, .5, 'G5')],
    ]
    for bar, notes in enumerate(chords):
        start = bar * 4
        event(events, start, 1.2, notes[0], 'pizz', .11, -.15)
        event(events, start + 2, 1.1, notes[0], 'pizz', .085, -.15)
        for beat in [.5, 1.5, 2.5, 3.5]:
            chord(events, start + beat, .42, notes[1:], 'guitar', .026, .55)
        for beat, duration, note in melody[bar]:
            event(events, start + beat, duration, note, 'marimba', .095, .2)
        event(events, start, .1, 60, 'wood', .026, -.3)
        event(events, start + 2, .1, 60, 'wood', .02, .3)
        for beat in [0, 1, 2, 3]:
            event(events, start + beat + .5, .08, 60, 'shaker', .008, .45)
    return {'id': 'c-pawprint-walk', 'title': 'C · 爪印散步', 'bpm': 104, 'beats': 4, 'bars': 16, 'events': events}


def song_d():
    events = []
    chords = [
        [50, 57, 62, 66], [45, 57, 61, 64], [47, 54, 59, 62], [43, 55, 59, 62],
        [50, 57, 62, 66], [45, 57, 61, 64], [47, 54, 59, 62], [43, 55, 59, 62],
        [43, 55, 59, 62], [42, 50, 57, 62], [40, 52, 55, 59], [45, 57, 61, 64],
        [43, 55, 59, 62], [42, 50, 57, 62], [45, 57, 61, 64], [45, 57, 61, 64],
    ]
    melody = [
        [(0, 2, 'A4'), (2, 2, 'D5')],
        [(0, 2, 'C#5'), (2, 2, 'E5')],
        [(0, 3, 'F#5'), (3, 1, 'E5')],
        [(0, 4, 'D5')],
        [(0, 2, 'F#5'), (2, 2, 'A5')],
        [(0, 2, 'E5'), (2, 2, 'C#5')],
        [(0, 3, 'D5'), (3, 1, 'B4')],
        [(0, 4, 'A4')],
        [(0, 2, 'B4'), (2, 2, 'D5')],
        [(0, 3, 'A5'), (3, 1, 'F#5')],
        [(0, 2, 'G5'), (2, 2, 'E5')],
        [(0, 4, 'C#5')],
        [(0, 2, 'D5'), (2, 2, 'G5')],
        [(0, 3, 'A5'), (3, 1, 'F#5')],
        [(0, 2, 'E5'), (2, 2, 'C#5')],
        [(0, 4, 'A4')],
    ]
    for bar, notes in enumerate(chords):
        start = bar * 4
        chord(events, start, 4, notes[1:], 'strings', .022, .85)
        chord(events, start, 4, [notes[0], notes[1]], 'pad', .012, .45)
        event(events, start, 3.5, notes[0], 'bass', .052, -.12)
        for beat, chord_index, pan in [(0, 1, -.45), (1.5, 2, .25), (2, 3, .45), (3.5, 2, -.2)]:
            event(events, start + beat, 1.25, notes[chord_index], 'nylon', .044, pan)
        for beat, duration, note in melody[bar]:
            event(events, start + beat, duration, note, 'flute', .064, .18)
    return {'id': 'd-clouds-over-grassland', 'title': 'D · 云影过草坡', 'bpm': 76, 'beats': 4, 'bars': 16, 'events': events}


def write_wav(path, audio):
    pcm = (np.clip(audio, -1, 1) * 32767).astype('<i2')
    with wave.open(str(path), 'wb') as output:
        output.setnchannels(2)
        output.setsampwidth(2)
        output.setframerate(SR)
        output.writeframes(pcm.tobytes())


def main():
    if not shutil.which('ffmpeg'):
        raise RuntimeError('ffmpeg is required')
    OUTPUT.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix='.bgm-samples-', dir=ROOT) as temporary:
        temporary_path = Path(temporary)
        requested = set(sys.argv[1:])
        for song in [*song_a_options(), song_b(), song_c(), song_d()]:
            if requested and song['id'] not in requested:
                continue
            audio, duration = render(song)
            wav_path = temporary_path / f"{song['id']}.wav"
            write_wav(wav_path, audio)
            destination_wav = OUTPUT / f"{song['id']}.wav"
            subprocess.run([
                'ffmpeg', '-y', '-hide_banner', '-loglevel', 'error', '-i', str(wav_path),
                '-af', 'loudnorm=I=-20:TP=-1.5:LRA=7', '-ar', str(SR), '-c:a', 'pcm_s16le',
                str(destination_wav),
            ], check=True)
            subprocess.run([
                'ffmpeg', '-y', '-hide_banner', '-loglevel', 'error', '-i', str(destination_wav),
                '-c:a', 'libmp3lame', '-q:a', '4',
                '-metadata', f"title={song['title']}", '-metadata', 'album=边牧成长计划 · 背景音乐样板',
                '-metadata', 'artist=Original procedural sample', str(OUTPUT / f"{song['id']}.mp3"),
            ], check=True)
            seam_left = audio[0] - audio[-1]
            seam_right = audio[1] - audio[-1]
            print(f"{song['id']}: {duration:.2f}s, events={len(song['events'])}, peak={np.max(np.abs(audio)):.3f}, seam={np.max(np.abs(seam_left)) + np.max(np.abs(seam_right)):.6f}")


if __name__ == '__main__':
    main()
